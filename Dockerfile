# syntax=docker/dockerfile:1

# ──────────────────────────────────────────────────────────
# Build stage — Bun + Vite
# ──────────────────────────────────────────────────────────
FROM oven/bun:1-alpine AS builder

WORKDIR /src

# Install deps (cache-friendly: only re-runs when manifest changes)
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --no-progress

# Copy sources and build the SPA
COPY . .
RUN bun run build

# ──────────────────────────────────────────────────────────
# Runtime stage — Bun.serve serving dist/ with SPA fallback
# ──────────────────────────────────────────────────────────
FROM oven/bun:1-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3001 \
    DATA_DIR=/app/data

# Drop privileges
RUN addgroup -S app && adduser -S -G app app

COPY --from=builder --chown=app:app /src/dist ./dist
COPY --from=builder --chown=app:app /src/server.js ./server.js
COPY --from=builder --chown=app:app /src/src/seo ./src/seo
COPY --from=builder --chown=app:app /src/src/cms ./src/cms

# Pre-create writable data dir for sqlite persistence (mounted as volume in compose)
RUN mkdir -p /app/data && chown -R app:app /app/data
VOLUME ["/app/data"]

USER app

EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget -q --spider http://127.0.0.1:${PORT}/ || exit 1

CMD ["bun", "run", "server.js"]
