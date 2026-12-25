FROM node:20-alpine
WORKDIR /app
COPY shared ./shared
COPY bookings/src ./bookings/src
USER node
EXPOSE 3004
CMD ["node","bookings/src/index.js"]
