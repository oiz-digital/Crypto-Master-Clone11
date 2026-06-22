# ──────────────────────────────────────────────────
# Zebvix Exchange — API Server
# Multi-stage production Dockerfile
# ──────────────────────────────────────────────────

# Stage 1: Dependencies
FROM node:24-alpine AS deps
WORKDIR /app

# Install pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

# Copy workspace manifests
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY lib/db/package.json ./lib/db/
COPY lib/db/tsconfig.json ./lib/db/
COPY artifacts/api-server/package.json ./artifacts/api-server/

# Install dependencies
RUN pnpm install --frozen-lockfile

# Stage 2: Build
FROM node:24-alpine AS builder
WORKDIR /app

RUN corepack enable && corepack prepare pnpm@latest --activate

COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/lib/db/node_modules ./lib/db/node_modules
COPY --from=deps /app/artifacts/api-server/node_modules ./artifacts/api-server/node_modules

# Copy source
COPY tsconfig.base.json tsconfig.json ./
COPY lib/ ./lib/
COPY artifacts/api-server/ ./artifacts/api-server/

# Build lib
RUN pnpm --filter @workspace/db run build 2>/dev/null || true

# Build api-server
WORKDIR /app/artifacts/api-server
RUN pnpm run build

# Stage 3: Production runner
FROM node:24-alpine AS runner
WORKDIR /app

# Security: non-root user
RUN addgroup --system --gid 1001 zebvix && \
    adduser  --system --uid  1001 zebvix

# Copy only the built bundle + node_modules needed at runtime
COPY --from=builder --chown=zebvix:zebvix /app/artifacts/api-server/dist ./dist
COPY --from=builder --chown=zebvix:zebvix /app/artifacts/api-server/node_modules ./node_modules
COPY --from=builder --chown=zebvix:zebvix /app/artifacts/api-server/package.json ./

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
  CMD wget -qO- http://localhost:${PORT:-8080}/api/healthz || exit 1

USER zebvix

ENV NODE_ENV=production
ENV PORT=8080

EXPOSE 8080

CMD ["node", "--enable-source-maps", "./dist/index.mjs"]
