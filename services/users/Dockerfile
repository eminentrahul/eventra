FROM node:20-alpine
WORKDIR /app
COPY shared ./shared
COPY users/src ./users/src
USER node
EXPOSE 3002
CMD ["node","users/src/index.js"]
