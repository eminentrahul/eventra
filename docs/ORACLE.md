# Deploy backend free on Oracle Cloud Always Free

Full microservice stack (gateway + 8 services + Postgres + Redis + RabbitMQ + Caddy HTTPS) on one free VM. Always on, no sleeping.

## 1. Create the Oracle account (you, ~5 min)
Sign up at https://www.oracle.com/cloud/free/ — a card is required for identity verification; Always Free resources are not charged. Choose home region **India West (Mumbai)** or **India South (Hyderabad)** if available (home region can't be changed later).

## 2. Create the VM (you, ~3 min)
Console → Compute → Instances → Create instance:
- Name: `eventra`
- Image: **Ubuntu 24.04** (Canonical)
- Shape: **VM.Standard.A1.Flex** (Ampere ARM, Always Free) — 2 OCPU / 12 GB RAM is within the free allowance; if "out of capacity", retry, reduce to 1 OCPU / 6 GB, or try another availability domain / time of day.
- Networking: create new VCN + public subnet, **assign a public IPv4 address**.
- SSH keys: **Paste public keys** → paste the key Muse gave you in chat (so Muse can deploy for you), or generate your own.
- Create, then copy the **public IP address**.

## 3. Open ports 80/443 (you, 1 min)
Instance → Virtual cloud network → Security Lists → Default → Add Ingress Rules:
`0.0.0.0/0` TCP **80**, and `0.0.0.0/0` TCP **443**. (SSH 22 is open by default.)

## 4. Deploy (Muse, or run yourself)
Give Muse the public IP and it will SSH in and run everything. Or yourself:
```bash
ssh ubuntu@<PUBLIC_IP>
curl -fsSL https://raw.githubusercontent.com/eminentrahul/eventra/main/infra/oracle/setup.sh | bash -s -- api.yourdomain.com
```
No domain yet? Use a free subdomain (e.g. DuckDNS) pointing at the IP, or pass the IP/sslip.io hostname like `<IP>.sslip.io` so Caddy can still issue a Let's Encrypt certificate.
`setup.sh` installs Docker, clones the repo, generates secrets into `infra/oracle/.env` (chmod 600), opens the host firewall, builds and starts the stack, and waits for `/health`.

## 5. Verify + wire the clients
- `curl https://api.yourdomain.com/health` → `{"status":"ok","service":"api-gateway"}`
- Web (Vercel): `NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api/v1`
- Mobile (EAS): `EXPO_PUBLIC_API_URL=https://api.yourdomain.com/api/v1`
- Razorpay webhook: `https://api.yourdomain.com/api/v1/payments/webhook/razorpay`

## 6. Updates & backups
Update: `~/eventra/infra/oracle/update.sh` (git pull + rebuild + health check).
Backups: nightly `pg_dump` cron to object storage; snapshot the boot volume monthly. Keep `.env` backed up in a password manager — losing `JWT_SECRET`/DB password means reissuing tokens / resetting the DB.
