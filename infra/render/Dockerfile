FROM node:22-alpine
WORKDIR /app
COPY services ./services
COPY infra/render/start.sh ./start.sh
RUN chmod +x start.sh
ENV NODE_ENV=production
CMD ["./start.sh"]
