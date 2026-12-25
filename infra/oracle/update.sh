#!/usr/bin/env bash
set -euo pipefail
cd "$HOME/eventra" && git pull --ff-only
cd infra/oracle && sudo docker compose -f docker-compose.prod.yml up -d --build
sudo docker image prune -f
curl -fsS http://localhost/health; echo
