FROM node:20-alpine
WORKDIR /app
COPY api-gateway/src ./src
USER node
EXPOSE 8080
CMD ["node","src/index.js"]
