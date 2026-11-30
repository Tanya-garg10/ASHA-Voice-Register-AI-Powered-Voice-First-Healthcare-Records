# ---------- Build stage ----------
FROM oven/bun:1 AS build
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run build

# ---------- Production stage ----------
FROM oven/bun:1 AS production
WORKDIR /app
ENV NODE_ENV=production \
    PORT=4173

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production

COPY --from=build /app/dist ./dist
COPY server.ts ./

EXPOSE 4173
CMD ["bun", "server.ts"]
