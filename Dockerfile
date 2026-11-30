# Build with a pinned Bun release for repeatable Astro builds.
FROM oven/bun:1.4.5-alpine AS build
WORKDIR /app

COPY package.json ./
RUN bun install

COPY . .
RUN bun install --frozen-lockfile && bun run build:static

# Serve the static output without carrying the build runtime into production.
FROM caddy:2-alpine AS runtime
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
USER 10001:10001
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/health || exit 1
CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
