FROM node:20-alpine
WORKDIR /app
COPY shared ./shared
COPY auth/src ./auth/src
USER node
EXPOSE 3001
CMD ["node","auth/src/index.js"]
