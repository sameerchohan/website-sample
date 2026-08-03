# Build from the monorepo root: docker build -f backend/Dockerfile -t katy-memorial-backend .

FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
COPY frontend/package.json ./frontend/package.json
COPY backend/package.json ./backend/package.json
RUN npm ci

FROM node:20-alpine AS builder
WORKDIR /app/backend
COPY --from=deps /app/node_modules /app/node_modules
COPY --from=deps /app/backend/node_modules ./node_modules
COPY backend/ ./
RUN npm run build

# node_modules here still includes devDependencies (tsx/typescript) since
# pruning them cleanly in an npm-workspaces monorepo needs a second `npm ci`
# with the full lockfile context. Trade a slightly larger image for a build
# that's guaranteed correct — revisit with a workspace-aware prune if image
# size becomes a real constraint.
FROM node:20-alpine AS runner
WORKDIR /app/backend
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 expressjs

COPY --from=builder --chown=expressjs:nodejs /app/node_modules /app/node_modules
COPY --from=builder --chown=expressjs:nodejs /app/backend/node_modules ./node_modules
COPY --from=builder --chown=expressjs:nodejs /app/backend/dist ./dist
COPY --from=builder --chown=expressjs:nodejs /app/backend/package.json ./package.json

USER expressjs
EXPOSE 4000
ENV PORT=4000

CMD ["node", "dist/index.js"]
