FROM node:20-alpine
WORKDIR /app
COPY shared ./shared
COPY events/src ./events/src
USER node
EXPOSE 3003
CMD ["node","events/src/index.js"]
