/**
 * /api/v1/withdraw — withdrawal management for users.
 * Handles withdrawal requests, balance checks, OTP/2FA verification stubs,
 * risk scoring, and withdrawal history.
 */
import { Router } from "express";
import { db } from "@workspace/db";
import {
  withdrawalRequestsTable, walletsTable, coinNetworksTable,
  blockchainNetworksTable, blockConfirmationsTable, blockchainLogsTable,
  coinsTable, addressBookTable,
} from "@workspace/db";
import { eq, and, desc, isNull, sql } from "drizzle-orm";
import { requireAuth, AuthRequest } from "../middlewares/auth.middleware";
import { validateAddress } from "../blockchain/utils/address";
import { z } from "zod";

const router = Router();
router.use(requireAuth);

const withdrawRequestSchema = z.object({
  coin: z.string().min(1).max(20).transform(s => s.toUpperCase()),
  network: z.string().min(1).max(50).transform(s => s.toLowerCase()),
  amount: z.string().regex(/^\d+(\.\d+)?$/, "Invalid amount"),
  toAddress: z.string().min(1).max(200),
  tag: z.string().max(100).optional(),
  saveToAddressBook: z.boolean().optional(),
  addressLabel: z.string().max(100).optional(),
  otpCode: z.string().optional(),
});

// POST /api/v1/withdraw/request — create a withdrawal
router.post("/request", async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const parsed = withdrawRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return void res.status(400).json({ error: "Validation error", details: parsed.error.issues });
    }
    const { coin, network: networkSlug, amount, toAddress, tag, saveToAddressBook, addressLabel } = parsed.data;

    // Validate coin
    const [coinRow] = await db.select().from(coinsTable).where(eq(coinsTable.symbol, coin));
    if (!coinRow?.isActive) return void res.status(404).json({ error: "Coin not found or inactive" });

    // Validate network
    const [network] = await db
      .select()
      .from(blockchainNetworksTable)
      .where(and(eq(blockchainNetworksTable.slug, networkSlug), isNull(blockchainNetworksTable.deletedAt)));
    if (!network?.isActive || network.isMaintenanceMode) {
      return void res.status(400).json({ error: "Network unavailable or in maintenance" });
    }
    if (!network.isWithdrawalEnabled) {
      return void res.status(400).json({ error: "Withdrawals disabled for this network" });
    }

    // Validate coin on network
    const [coinNet] = await db
      .select()
      .from(coinNetworksTable)
      .where(and(
        eq(coinNetworksTable.coinSymbol, coin),
        eq(coinNetworksTable.networkId, network.id),
        eq(coinNetworksTable.isActive, true),
        eq(coinNetworksTable.isWithdrawalEnabled, true),
        isNull(coinNetworksTable.deletedAt),
      ));
    if (!coinNet) return void res.status(400).json({ error: "Withdrawals not supported for this coin on this network" });

    // Validate address
    const addrValidation = await validateAddress(network.slug, toAddress, tag);
    if (!addrValidation.isValid) {
      return void res.status(400).json({ error: addrValidation.error ?? "Invalid withdrawal address" });
    }

    // Check blacklist
    const [blacklisted] = await db
      .select()
      .from(addressBookTable)
      .where(and(
        eq(addressBookTable.address, toAddress),
        eq(addressBookTable.status, "blacklist"),
      ));
    if (blacklisted) return void res.status(400).json({ error: "Address is blacklisted" });

    // Parse amount
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      return void res.status(400).json({ error: "Invalid amount" });
    }
    const minAmt = parseFloat(coinNet.withdrawalMinAmount ?? "0");
    if (amountNum < minAmt) {
      return void res.status(400).json({ error: `Minimum withdrawal is ${minAmt} ${coin}` });
    }
    if (coinNet.withdrawalMaxAmount) {
      const maxAmt = parseFloat(coinNet.withdrawalMaxAmount);
      if (amountNum > maxAmt) {
        return void res.status(400).json({ error: `Maximum withdrawal is ${maxAmt} ${coin}` });
      }
    }

    // Calculate fee
    const feeFixed = parseFloat(coinNet.withdrawalFee ?? "0");
    const fee = coinNet.withdrawalFeeType === "percent"
      ? (amountNum * feeFixed) / 100
      : feeFixed;
    const netAmount = amountNum - fee;
    if (netAmount <= 0) return void res.status(400).json({ error: "Amount too small after fees" });

    // Check balance
    const [wallet] = await db
      .select()
      .from(walletsTable)
      .where(and(
        eq(walletsTable.userId, userId),
        eq(walletsTable.coin, coin),
        eq(walletsTable.walletType, "spot"),
      ));
    const available = parseFloat(wallet?.available ?? "0");
    if (available < amountNum) {
      return void res.status(400).json({ error: "Insufficient balance" });
    }

    // Risk score: basic — flag high-value withdrawals
    const riskScore = amountNum > 10000 ? 75 : amountNum > 1000 ? 30 : 0;
    const requiresAdminApproval = riskScore >= 75;

    // Create withdrawal
    const [withdrawal] = await db.insert(withdrawalRequestsTable).values({
      userId,
      coin,
      network: networkSlug,
      amount: amount,
      fee: fee.toFixed(18),
      networkFee: fee.toFixed(18),
      netAmount: netAmount.toFixed(18),
      toAddress: addrValidation.normalizedAddress ?? toAddress,
      tag,
      status: requiresAdminApproval ? "admin_review" : "security_check",
      riskScore,
      requiresAdminApproval,
      ipAddress: req.ip,
      userAgent: req.headers["user-agent"],
    }).returning();

    // Optionally save address to address book
    if (saveToAddressBook && addressLabel) {
      await db.insert(addressBookTable).values({
        userId,
        networkId: network.id,
        coinSymbol: coin,
        label: addressLabel,
        address: addrValidation.normalizedAddress ?? toAddress,
        tag,
        status: "active",
      }).onConflictDoNothing();
    }

    // Audit log
    await db.insert(blockchainLogsTable).values({
      networkId: network.id,
      level: "info",
      category: "withdrawal",
      message: `Withdrawal request ${withdrawal.id} created for ${amount} ${coin}`,
      referenceId: withdrawal.id,
      referenceType: "withdrawal_request",
      metadata: { riskScore, requiresAdminApproval },
    });

    res.status(201).json({
      withdrawal: {
        id: withdrawal.id,
        status: withdrawal.status,
        amount: withdrawal.amount,
        fee: withdrawal.fee,
        netAmount: withdrawal.netAmount,
        toAddress: withdrawal.toAddress,
        riskScore,
        requiresAdminApproval,
      },
      message: requiresAdminApproval
        ? "Withdrawal requires admin approval due to risk assessment"
        : "Withdrawal submitted and pending security check",
    });
  } catch (e) {
    req.log.error(e);
    res.status(500).json({ error: "Failed to create withdrawal" });
  }
});

// GET /api/v1/withdraw/history — user withdrawal history
router.get("/history", async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const limit = Math.min(parseInt(String(req.query.limit ?? "50")), 200);
    const offset = parseInt(String(req.query.offset ?? "0"));

    const withdrawals = await db
      .select()
      .from(withdrawalRequestsTable)
      .where(eq(withdrawalRequestsTable.userId, userId))
      .orderBy(desc(withdrawalRequestsTable.createdAt))
      .limit(limit)
      .offset(offset);

    res.json({ withdrawals, limit, offset });
  } catch (e) {
    req.log.error(e);
    res.status(500).json({ error: "Failed to fetch withdrawal history" });
  }
});

// GET /api/v1/withdraw/:id — single withdrawal
router.get("/:id", async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const [withdrawal] = await db
      .select()
      .from(withdrawalRequestsTable)
      .where(and(eq(withdrawalRequestsTable.id, req.params.id), eq(withdrawalRequestsTable.userId, userId)));
    if (!withdrawal) return void res.status(404).json({ error: "Withdrawal not found" });

    let confirmation = null;
    if (withdrawal.txHash) {
      const [conf] = await db
        .select()
        .from(blockConfirmationsTable)
        .where(eq(blockConfirmationsTable.withdrawalId, withdrawal.id));
      confirmation = conf ?? null;
    }

    res.json({ withdrawal, confirmation });
  } catch (e) {
    req.log.error(e);
    res.status(500).json({ error: "Failed to fetch withdrawal" });
  }
});

// POST /api/v1/withdraw/:id/cancel — cancel pending withdrawal
router.post("/:id/cancel", async (req: AuthRequest, res) => {
  try {
    const userId = req.userId!;
    const [withdrawal] = await db
      .select()
      .from(withdrawalRequestsTable)
      .where(and(eq(withdrawalRequestsTable.id, req.params.id), eq(withdrawalRequestsTable.userId, userId)));
    if (!withdrawal) return void res.status(404).json({ error: "Withdrawal not found" });

    const cancellable = ["pending", "security_check"];
    if (!cancellable.includes(withdrawal.status)) {
      return void res.status(400).json({ error: `Cannot cancel withdrawal in status: ${withdrawal.status}` });
    }

    await db.update(withdrawalRequestsTable)
      .set({ status: "cancelled", updatedAt: new Date() })
      .where(eq(withdrawalRequestsTable.id, withdrawal.id));

    res.json({ message: "Withdrawal cancelled successfully" });
  } catch (e) {
    req.log.error(e);
    res.status(500).json({ error: "Failed to cancel withdrawal" });
  }
});

export default router;
