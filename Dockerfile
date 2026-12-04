FROM node:22-bookworm-slim

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev && npm install --global tsx@4.20.6

ENV NODE_ENV=production
USER node
EXPOSE 3000
CMD ["npm", "run", "start"]
