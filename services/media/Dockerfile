FROM node:20-alpine
WORKDIR /app
COPY shared ./shared
COPY media/src ./media/src
USER node
EXPOSE 3007
CMD ["node","media/src/index.js"]
