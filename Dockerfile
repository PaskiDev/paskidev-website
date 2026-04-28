# syntax=docker/dockerfile:1
FROM oven/bun:1-alpine AS builder
WORKDIR /src
COPY package.json bun.lock bunfig.toml ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

FROM oven/bun:1-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3001
COPY --from=builder /src/dist ./dist
COPY --from=builder /src/server.js ./server.js
EXPOSE 3001
CMD ["bun", "run", "server.js"]
