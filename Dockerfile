# Base environment: small Node 20 image
FROM node:20-alpine

WORKDIR /app

# Dependencies: none (server.js uses only Node built-ins).
# Copying package.json first keeps Docker's layer cache effective.
COPY package.json ./
RUN npm install --omit=dev

# Application files
COPY engine.js server.js ./

# Run as the non-root user that ships with the node image
USER node

ENV PORT=10000
EXPOSE 10000

# Startup command
CMD ["node", "server.js"]
