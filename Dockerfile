# Two stages: the build needs the whole toolchain, the runtime needs Node and
# the adapter's output and nothing else.
FROM node:22-slim AS build

WORKDIR /app
RUN corepack enable

# Dependencies first, so a change to the site's source does not re-resolve them.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

FROM node:22-slim

WORKDIR /app
ENV NODE_ENV=production

# adapter-node bundles the server, and every dependency here is a build-time
# one, so there is no node_modules to carry across.
COPY --from=build /app/build ./build
COPY --from=build /app/package.json ./

# Caddy reaches this by container name on the shared network.
ENV HOST=0.0.0.0
ENV PORT=3001
EXPOSE 3001

CMD ["node", "build/index.js"]
