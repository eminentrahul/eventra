# Deployment

Chosen stack (free to start, scales up): **Vercel** (web) + **Render** (microservices, Postgres, Redis) + **EAS** (Android/iOS builds). Auto-deploy on every push to `main`.

## 1. Backend — Render Blueprint (one click)
1. Sign up at render.com with GitHub.
2. Dashboard → **New → Blueprint** → select `eminentrahul/eventra` → Apply. `render.yaml` creates: gateway (public), auth/users/events/bookings/payments/notifications/media/analytics (private), Postgres, Redis.
3. Fill the `sync: false` secrets when prompted (Razorpay keys, SMTP, S3) — or leave blank until payments/email go live.
4. Note the gateway URL, e.g. `https://eventra-gateway.onrender.com`; verify `GET /health`.
5. Run `db/init/001_schema.sql` against the Render Postgres (Dashboard → Connect → PSQL, or any SQL client).
Notes: free web services sleep when idle (first request slow); private services and persistent Postgres need a paid plan for production. Upgrade plans in the dashboard when real users arrive.

## 2. Web — Vercel
1. Sign up at vercel.com with GitHub → **Add New Project** → import `eminentrahul/eventra`.
2. Root Directory: `apps/web` (framework auto-detected as Next.js).
3. Environment variable: `NEXT_PUBLIC_API_URL=https://eventra-gateway.onrender.com/api/v1`
4. Deploy → live at `eventra-*.vercel.app`; add a custom domain in Project → Settings → Domains.

## 3. Mobile — EAS (Expo)
```bash
cd apps/mobile && npm install && npx eas login
npx eas build --platform all --profile production
npx eas submit --platform all   # needs Apple Developer + Google Play accounts
```
Set `EXPO_PUBLIC_API_URL` to the gateway URL in EAS secrets. Store listing needs: icons/screenshots, privacy policy URL, data-safety / app-privacy forms.

## 4. Payments & notifications go-live
- Razorpay: live keys → Render env `RAZORPAY_KEY_ID/SECRET`; webhook URL `https://eventra-gateway.onrender.com/api/v1/payments/webhook/razorpay`; test a ₹1 payment + refund.
- Email: SMTP provider (Resend/SES) → `SMTP_URL`; set SPF/DKIM/DMARC on your domain.
- Push: FCM (Android) + APNs key (iOS) in EAS credentials.

## 5. Production checklist
Custom domains + TLS (automatic on Vercel/Render), DB backups + restore drill, Sentry DSN, uptime alerts on `/health`, rate-limit/WAF, privacy/terms/refund pages, admin account seeded with role=admin, load test checkout, pen-test before public launch.

## Alternatives
All-in-one VPS: `docker compose up -d` behind Caddy/Nginx. Scale-out: Kubernetes manifests in `infra/k8s/`, Terraform in `infra/terraform/`.
