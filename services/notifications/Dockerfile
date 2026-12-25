FROM node:20-alpine
WORKDIR /app
COPY shared ./shared
COPY notifications/src ./notifications/src
USER node
EXPOSE 3006
CMD ["node","notifications/src/index.js"]
