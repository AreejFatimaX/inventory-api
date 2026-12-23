FROM node:24-alpine

WORKDIR /app

# Copy the package files first so Docker can cache the installed dependencies
COPY package*.json ./
RUN npm ci --omit=dev

COPY *.js ./

# Run as the normal "node" user instead of root
USER node

EXPOSE 3000

CMD ["node", "server.js"]
