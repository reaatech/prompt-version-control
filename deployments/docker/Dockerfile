FROM node:22-bookworm-slim AS base
RUN apt-get update && apt-get upgrade -y && rm -rf /var/lib/apt/lists/* \
    && npm install -g pnpm@12.30.1

FROM base AS dev
WORKDIR /app
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml .npmrc ./
COPY packages/ packages/
COPY tsconfig.json tsconfig.typecheck.json turbo.json ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm db:generate
EXPOSE 3000
CMD ["pnpm", "--filter", "@reaatech/prompt-version-control-server", "dev"]

FROM base AS builder
WORKDIR /app
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml .npmrc ./
COPY packages/ packages/
COPY tsconfig.json tsconfig.typecheck.json turbo.json ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build
RUN pnpm --filter=@reaatech/prompt-version-control-server deploy --prod --legacy /app/prod/server

FROM node:22-bookworm-slim AS runtime
RUN apt-get update && apt-get upgrade -y && apt-get install -y --no-install-recommends dumb-init \
    && rm -rf /var/lib/apt/lists/* /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
    && rm -f /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
    && addgroup --gid 1001 nodejs \
    && adduser --uid 1001 --gid 1001 --disabled-password --gecos "" nodejs
WORKDIR /app
COPY --from=builder --chown=nodejs:nodejs /app/prod/server ./
COPY --from=builder --chown=nodejs:nodejs /app/packages/server/prisma ./prisma
COPY --from=builder --chown=nodejs:nodejs /app/docs/api/openapi.yaml ./docs/api/openapi.yaml
USER nodejs
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/health', { headers: { host: 'localhost' } }).then(r => { if (!r.ok) process.exit(1) }).catch(() => process.exit(1))"
ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "packages/server/dist/index.js"]
