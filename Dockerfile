# syntax=docker/dockerfile:1.7

# ──────────────────────────────────────────────────────────
# Build stage — Node + npm (bun was unstable in this container env)
# ──────────────────────────────────────────────────────────
FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN npm run build

# ──────────────────────────────────────────────────────────
# Runtime stage — Nginx serving the static dist/
# ──────────────────────────────────────────────────────────
FROM nginx:1.27-alpine AS runtime

# Replace default config with the SPA-aware one
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built artifacts
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

# Default nginx CMD already runs in foreground
