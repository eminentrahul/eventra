#!/usr/bin/env bash
# Run once on a fresh Ubuntu 22.04/24.04 VM (Oracle Always Free ARM or x86).
set -euo pipefail
DOMAIN="${1:-localhost}"
sudo apt-get update -y
sudo apt-get install -y docker.io docker-compose-v2 git ufw openssl
sudo systemctl enable --now docker
sudo usermod -aG docker "$USER" || true
# Host firewall (also open 80/443 in Oracle Security List — see docs/ORACLE.md)
sudo ufw allow OpenSSH; sudo ufw allow 80/tcp; sudo ufw allow 443/tcp; sudo ufw --force enable
cd "$HOME"
[ -d eventra ] || git clone https://github.com/eminentrahul/eventra.git
cd eventra/infra/oracle
if [ ! -f .env ]; then
  cat > .env <<ENV
NODE_ENV=production
DOMAIN=$DOMAIN
JWT_SECRET=$(openssl rand -hex 32)
POSTGRES_PASSWORD=$(openssl rand -hex 24)
DATABASE_URL=postgres://eventra:CHANGE_ME@postgres:5432/eventra
REDIS_URL=redis://redis:6379
RABBITMQ_URL=amqp://guest:guest@rabbitmq:5672
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
SMTP_URL=
S3_BUCKET=
SENTRY_DSN=
ENV
  # keep DATABASE_URL password in sync with POSTGRES_PASSWORD
  PW=$(grep POSTGRES_PASSWORD .env | cut -d= -f2); sed -i "s/CHANGE_ME/$PW/" .env
  chmod 600 .env
fi
sudo docker compose -f docker-compose.prod.yml up -d --build
echo "Waiting for gateway health..."
for i in $(seq 1 30); do curl -fsS http://localhost/health && break || sleep 5; done
echo; echo "Eventra backend is up. Public URL: https://$DOMAIN/health (http://$DOMAIN/health until DNS+TLS settle)"
