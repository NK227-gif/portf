# Builds the contact server (server/) from the repo root, so hosts work with default settings.
FROM node:22-alpine
WORKDIR /app
COPY server/package*.json ./
RUN npm ci --omit=dev
COPY server/ ./
ENV NODE_ENV=production
USER node
EXPOSE 8787
CMD ["node", "index.js"]
