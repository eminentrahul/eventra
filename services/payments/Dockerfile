FROM node:20-alpine
WORKDIR /app
COPY shared ./shared
COPY payments/src ./payments/src
USER node
EXPOSE 3005
CMD ["node","payments/src/index.js"]
