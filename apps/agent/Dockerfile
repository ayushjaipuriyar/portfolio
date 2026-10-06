# Stage 1: Dependencies
FROM node:22-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy workspace config
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml* ./
COPY apps/agent/package.json ./apps/agent/
COPY packages/shared/package.json ./packages/shared/

# Install dependencies
RUN corepack enable && pnpm install --frozen-lockfile

# Stage 2: Build
FROM node:22-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/agent/node_modules ./apps/agent/node_modules
COPY --from=deps /app/packages/shared/node_modules ./packages/shared/node_modules

# Copy source
COPY apps/agent/ ./apps/agent/
COPY packages/shared/ ./packages/shared/

WORKDIR /app/apps/agent

# Build
RUN pnpm build

# Stage 3: Production
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 agent

# Copy built assets
COPY --from=builder --chown=agent:nodejs /app/apps/agent/dist ./dist
COPY --from=builder --chown=agent:nodejs /app/apps/agent/node_modules ./node_modules
COPY --from=builder --chown=agent:nodejs /app/apps/agent/package.json ./

USER agent

EXPOSE 3001

CMD ["node", "dist/index.js"]
