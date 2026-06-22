# Zebvix Exchange — Feature Registry

Complete feature inventory across all modules. Each entry shows its status, the admin toggle (where applicable), and the relevant code location.

---

## Legend
- ✅ **Live** — fully implemented, routed, and backed by DB
- 🔧 **Config** — can be toggled from Admin Panel → Feature Flags or Exchange Settings
- 🔑 **Auth-gated** — requires user login
- 👑 **Admin-only** — requires admin/superadmin role

---

## 1. Authentication & Security

| Feature | Status | Toggle | Notes |
|---------|--------|--------|-------|
| Email + password login | ✅ | `loginEnabled` | Rate-limited per IP and email |
| User registration | ✅ | `registrationEnabled` | Password policy enforced |
| Email verification | ✅ | — | OTP token via nodemailer |
| Forgot / reset password | ✅ | — | Time-limited reset token |
| Two-factor authentication (2FA) | ✅ | — | TOTP via speakeasy; recovery codes generated |
| JWT access token (15 min) | ✅ | — | HTTP-only cookie + Bearer header (mobile) |
| Refresh token (30 days) | ✅ | — | Rotated on each refresh |
| Session management | ✅ | — | Multi-device session list + revoke |
| Login history | ✅ | — | IP, user-agent, geo stored per login |
| Account lockout | ✅ | — | Auto-lock after N failed attempts |
| Password history enforcement | ✅ | — | Prevents reuse of last N passwords |
| Password expiry | ✅ | 🔧 settings | Configurable expiry days |
| Security event log | ✅ | — | Suspicious activity logged |
| Sub-accounts | ✅ | — | Multiple sub-accounts per master user |
| API key management | ✅ | — | Create / revoke / permission-scope keys |
| QR login (mobile ↔ web) | ✅ | — | 5-min expiry token; polled by browser |

---

## 2. KYC / Identity Verification

| Feature | Status | Toggle |
|---------|--------|--------|
| KYC submission flow | ✅ | `kycEnabled` |
| KYC levels: none / basic / advanced / full | ✅ | — |
| Document upload | ✅ | — |
| Admin KYC review queue | ✅ 👑 | — |
| KYC status notifications | ✅ | — |
| AML compliance case management | ✅ 👑 | — |

---

## 3. Spot Trading

| Feature | Status | Toggle |
|---------|--------|--------|
| Limit orders | ✅ | `tradingEnabled` |
| Market orders | ✅ | `tradingEnabled` |
| Stop-limit orders | ✅ | `tradingEnabled` |
| Stop-market orders | ✅ | `tradingEnabled` |
| Time-in-force: GTC / IOC / FOK / GTD / POST_ONLY | ✅ | — |
| GTD expiry scheduler | ✅ | — | Auto-cancels expired orders |
| Order book (real-time) | ✅ | — | Price-time priority |
| Trade history | ✅ | — | Per-user + public feed |
| Depth chart data | ✅ | — | Snapshot + delta WebSocket stream |
| Partial fills | ✅ | — | Handled by matching engine |
| Maker / taker fee tiers | ✅ | 🔧 admin | Per-volume level + user overrides |
| Zero-fee mode | ✅ | `zeroFeeEnabled` | Global override |
| Market surveillance | ✅ 👑 | — | Wash-trade detection |
| Admin engine control | ✅ 👑 | — | Start / stop / reset matching engine |

---

## 4. Futures Trading

| Feature | Status | Toggle |
|---------|--------|--------|
| Perpetual futures positions | ✅ | `futuresEnabled` |
| Leverage trading interface | ✅ | — |
| Funding rates | ✅ | — |
| Position management | ✅ | — | Long / short, close position |
| Admin futures config | ✅ 👑 | — |

---

## 5. Margin Trading

| Feature | Status | Toggle |
|---------|--------|--------|
| Margin accounts | ✅ | `marginEnabled` |
| Borrow funds | ✅ | — |
| Repay loans | ✅ | — |
| Borrow history | ✅ | — |
| Repayment history | ✅ | — |
| Liquidation risk display | ✅ | — |

---

## 6. Earn

| Feature | Status | Toggle |
|---------|--------|--------|
| Flexible earn products | ✅ | `earnEnabled` |
| Subscribe to earn product | ✅ | — |
| Redeem flexible savings | ✅ | — |
| Earn subscriptions history | ✅ | — |
| Admin earn product management | ✅ 👑 | — |

---

## 7. Staking

| Feature | Status | Toggle |
|---------|--------|--------|
| Fixed staking products | ✅ | — |
| Stake tokens | ✅ | — |
| Unstake / claim rewards | ✅ | — |
| Staking positions history | ✅ | — |
| Admin staking product management | ✅ 👑 | — |

---

## 8. P2P Trading

| Feature | Status | Toggle |
|---------|--------|--------|
| Create P2P ad (buy/sell) | ✅ | — |
| Browse and filter ads | ✅ | — |
| Accept P2P order | ✅ | — |
| Cancel / dispute order | ✅ | — |
| Admin P2P oversight | ✅ 👑 | — |

---

## 9. OTC Desk

| Feature | Status | Toggle |
|---------|--------|--------|
| Request OTC quote | ✅ | — |
| Accept / reject quote | ✅ | — |
| OTC order history | ✅ | — |
| Admin OTC management | ✅ 👑 | — |

---

## 10. Copy Trading

| Feature | Status | Toggle |
|---------|--------|--------|
| Master trader profiles | ✅ | `copyTradingEnabled` |
| Follow / unfollow trader | ✅ | — |
| Copy subscription settings | ✅ | — |
| Copy PnL tracking | ✅ | — |
| Admin copy trading panel | ✅ 👑 | — |

---

## 11. AI Trading

| Feature | Status | Toggle |
|---------|--------|--------|
| AI strategy listings | ✅ | `aiTradingEnabled` |
| Subscribe to AI strategy | ✅ | — |
| AI subscription management | ✅ | — |
| Admin AI strategy config | ✅ 👑 | — |

---

## 12. Launchpad

| Feature | Status | Toggle |
|---------|--------|--------|
| Project listing page | ✅ | — |
| Commit allocation | ✅ | — |
| Claim token allocation | ✅ | — |
| Launchpad subscriptions | ✅ | — |
| Admin launchpad management | ✅ 👑 | — |

---

## 13. Wallet & Finance

| Feature | Status | Toggle |
|---------|--------|--------|
| Spot wallet balances | ✅ | — |
| Funding wallet | ✅ | — |
| Internal transfer (spot ↔ funding) | ✅ | — |
| Deposit address generation | ✅ | `depositEnabled` |
| Withdrawal submission | ✅ | `withdrawalEnabled` |
| Withdrawal address book | ✅ | — |
| Transaction history | ✅ | — |
| Double-entry ledger | ✅ | — | Every balance change journaled |
| Admin deposit review | ✅ 👑 | — |
| Admin withdrawal approval queue | ✅ 👑 | — |
| Admin manual wallet adjustment | ✅ 👑 | — |
| Exchange treasury management | ✅ 👑 | — |
| Hot / cold wallet tracking | ✅ 👑 | — |
| Treasury transaction log | ✅ 👑 | — |

---

## 14. Blockchain Gateway

| Feature | Status | Chain |
|---------|--------|-------|
| Bitcoin (BTC) | ✅ | UTXO, address derivation, confirmations |
| EVM chains (ETH, BNB, MATIC, etc.) | ✅ | ERC-20 token support |
| Solana (SOL) | ✅ | SPL token support |
| Generic adapter (fallback) | ✅ | Any unsupported chain |
| Block confirmation tracking | ✅ | Per-network required confirmations |
| RPC node management | ✅ 👑 | Multiple nodes per network |
| Gas settings per network | ✅ 👑 | |
| Chain health monitoring | ✅ 👑 | Node latency, block height |
| Coin listing requests | ✅ | — |
| Admin coin network config | ✅ 👑 | — |

---

## 15. VIP Program

| Feature | Status |
|---------|--------|
| VIP level tiers | ✅ |
| User VIP status tracking | ✅ |
| VIP benefits per level | ✅ |
| Trader leaderboard | ✅ |
| User rank by trading volume | ✅ |
| Admin VIP level config | ✅ 👑 |
| Admin user VIP upgrade | ✅ 👑 |

---

## 16. Institutional

| Feature | Status |
|---------|--------|
| Institutional account registration | ✅ |
| Sub-account management | ✅ |
| Dedicated API access | ✅ |
| Compliance case tracking | ✅ |
| Admin institutional panel | ✅ 👑 |

---

## 17. Referral Program

| Feature | Status | Toggle |
|---------|--------|--------|
| Unique referral code per user | ✅ | `referralEnabled` |
| Referral link + QR code | ✅ | — |
| Referral tracking | ✅ | — |
| Admin referrals overview | ✅ 👑 | — |

---

## 18. Price Alerts

| Feature | Status |
|---------|--------|
| Create price alert (above/below threshold) | ✅ |
| Alert history | ✅ |
| Delete alert | ✅ |
| Admin alert overview | ✅ 👑 |

---

## 19. Markets & Data

| Feature | Status |
|---------|--------|
| Live ticker feed | ✅ |
| 24h price change, volume, high/low | ✅ |
| Candlestick (OHLCV) data | ✅ |
| Trading pair management | ✅ 👑 |
| Market categories | ✅ |
| Public trade feed | ✅ |
| Market statistics | ✅ |
| Portfolio analytics | ✅ 🔑 |
| Market insights | ✅ |

---

## 20. WebSocket Real-Time Streams

| Stream | Data |
|--------|------|
| `ticker:<symbol>` | Price, volume, 24h change — live |
| `orderbook:<symbol>` | Depth snapshot + incremental deltas |
| `trades:<symbol>` | Public trade executions |
| `orders` | User's own order fill/cancel/partial updates |
| `wallet` | User's balance changes |
| Admin broadcast | Feature flag changes, system alerts |

---

## 21. Notifications

| Feature | Status |
|---------|--------|
| In-app notification center | ✅ |
| Notification settings (per type) | ✅ |
| Email notifications (via SMTP) | ✅ 🔧 |
| Admin push broadcast | ✅ 👑 |
| Push notification log | ✅ 👑 |

---

## 22. Mobile Backend

| Feature | Status | Notes |
|---------|--------|-------|
| Mobile JWT login | ✅ | Bearer token for Flutter apps |
| Token refresh | ✅ | 30-day refresh, 15-min access |
| QR code login | ✅ | Web generates QR, mobile scans to confirm |
| Device registration | ✅ | OS, model, manufacturer, app version stored |
| Push token registration (FCM / APNs) | ✅ | Per-device push token |
| Device heartbeat | ✅ | Online/offline tracking |
| Trust / block device | ✅ | Per-device admin control |
| App version check | ✅ | Returns: ok / optional_update / force_update / maintenance |
| Force-update enforcement | ✅ | Admin-configurable per platform |
| Maintenance mode per platform | ✅ | Blocks app with maintenance message |
| Mobile dashboard (aggregated) | ✅ | Balances, orders, trades, trending in one call |
| Favorites watchlist | ✅ | Per-user favorite markets |
| Mobile wallet + QR deposit | ✅ | QR code for deposit address |
| Mobile settings | ✅ | Theme, language, currency, biometric, notification prefs |
| Push notification history | ✅ | Per-user notification log |
| Targeted push send | ✅ 👑 | By userId or deviceToken |
| Broadcast push | ✅ 👑 | All or platform-filtered |
| Mobile analytics | ✅ 👑 | Devices by platform, version distribution |
| Admin Mobile Center | ✅ 👑 | Device stats, online count, push logs, version control |

---

## 23. Admin Panel

### Overview & Analytics
| Page | Status |
|------|--------|
| Admin dashboard | ✅ |
| Analytics | ✅ |
| Reports | ✅ |

### Users
| Page | Status |
|------|--------|
| User list + search + filter | ✅ |
| User detail (activity, wallets, orders, KYC) | ✅ |
| KYC review queue | ✅ |
| Roles & permissions | ✅ |
| Compliance & AML cases | ✅ |
| Security center | ✅ |

### Trading
| Page | Status |
|------|--------|
| Orders overview | ✅ |
| Trades overview | ✅ |
| Markets management | ✅ |
| Coins management | ✅ |
| Fee schedule | ✅ |
| Trading controls | ✅ |
| Risk management | ✅ |
| Market surveillance | ✅ |

### Finance
| Page | Status |
|------|--------|
| Wallets | ✅ |
| Deposits queue | ✅ |
| Withdrawals queue | ✅ |
| Exchange finance / P&L | ✅ |
| Treasury | ✅ |

### Blockchain
| Page | Status |
|------|--------|
| Networks config | ✅ |
| RPC nodes | ✅ |
| Deposits | ✅ |
| Withdrawals | ✅ |
| Treasury wallets | ✅ |
| Coin listings | ✅ |
| Gas monitor | ✅ |
| Chain logs | ✅ |

### Infrastructure
| Page | Status |
|------|--------|
| Matching engine control | ✅ |
| System monitoring | ✅ |
| Health dashboard | ✅ |
| System settings | ✅ |
| Feature flags | ✅ |
| Settings history / audit | ✅ |
| Audit logs | ✅ |
| Developer tools | ✅ |
| Backups | ✅ |

### Content & Communication
| Page | Status |
|------|--------|
| CMS content blocks | ✅ |
| Media library | ✅ |
| Support tickets | ✅ |
| Notifications dispatch | ✅ |

### Advanced Trading
| Page | Status |
|------|--------|
| Earn & staking admin | ✅ |
| Copy trading admin | ✅ |
| AI trading admin | ✅ |
| Launchpad admin | ✅ |
| P2P admin | ✅ |
| OTC admin | ✅ |
| Institutional admin | ✅ |
| VIP management | ✅ |

### Mobile Center
| Page | Status |
|------|--------|
| Mobile dashboard | ✅ |
| Device management | ✅ |
| Push notifications | ✅ |
| App version management | ✅ |

---

## 24. Feature Flags (Admin-Configurable)

These flags are stored in `feature_flags` DB table and can be toggled live from **Admin → Feature Flags** without a deployment.

| Flag Key | Default | Description |
|----------|---------|-------------|
| `registrationEnabled` | `true` | Allow new user sign-ups |
| `loginEnabled` | `true` | Allow user logins |
| `tradingEnabled` | `true` | Enable spot order placement |
| `depositEnabled` | `true` | Allow deposit requests |
| `withdrawalEnabled` | `true` | Allow withdrawal submissions |
| `kycEnabled` | `true` | Enable KYC flow |
| `referralEnabled` | `true` | Enable referral program |
| `earnEnabled` | `false` | Enable earn products |
| `futuresEnabled` | `false` | Enable futures trading |
| `marginEnabled` | `false` | Enable margin trading |
| `copyTradingEnabled` | `false` | Enable copy trading |
| `aiTradingEnabled` | `false` | Enable AI trading strategies |
| `zeroFeeEnabled` | `false` | Waive all trading fees globally |

Additional dynamic flags can be created from the Admin Panel with custom keys, categories, and descriptions.

---

## 25. Exchange Settings (Global Config)

Stored in `exchange_settings` table. All configurable from **Admin → Settings**.

| Setting | Description |
|---------|-------------|
| Exchange name / logo | Branding |
| Supported fiat currencies | For display and conversion |
| Default language | Platform default locale |
| Password policy | Min length, complexity, expiry, history |
| 2FA enforcement | Require 2FA for withdrawals |
| KYC levels required | Per-action KYC level enforcement |
| Maintenance mode | Platform-wide maintenance toggle |
| SMTP settings | Email delivery config |
| WebSocket config | Heartbeat interval, snapshot interval |
| Mobile OTP | OTP sender, length, max retries |
| Trading schedule | Market open/close windows |

---

## 26. Codegen & API Contract

| Artefact | Source | Generated Output |
|---------|--------|-----------------|
| OpenAPI spec | `lib/api-spec/openapi.yaml` | — |
| React Query hooks | Orval codegen | `lib/api-client-react/src/generated/` |
| Zod request/response schemas | Orval codegen | `lib/api-zod/src/generated/` |

Run `pnpm --filter @workspace/api-spec run codegen` after any OpenAPI change.

---

*Last updated: June 2026 — reflects Prompts 1–8 (core exchange, advanced trading, mobile backend).*
