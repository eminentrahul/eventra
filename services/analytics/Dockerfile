FROM node:20-alpine
WORKDIR /app
COPY shared ./shared
COPY analytics/src ./analytics/src
USER node
EXPOSE 3008
CMD ["node","analytics/src/index.js"]
