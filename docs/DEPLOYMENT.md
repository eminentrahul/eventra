# Deployment & Go-Live Checklist
1. Cloud account, domain + TLS, managed Postgres/Redis/RabbitMQ, S3 bucket, CDN.
2. Fill .env from .env.example (JWT_SECRET 32+ chars, DB URLs, Razorpay/Stripe keys, SMTP, FCM/APNs, Sentry DSN).
3. `docker compose up --build` (staging) or `kubectl apply -f infra/k8s/` (prod); run db/init migrations.
4. Web: deploy apps/web (Vercel or container). Mobile: `eas build --platform all`, submit via EAS Submit; need Apple Developer + Google Play accounts, privacy policy URL, app icons/screenshots, data-safety forms.
5. Payments live-mode + webhook URLs, test refund; email domain SPF/DKIM/DMARC; push certs.
6. Backups + restore drill, alerts, status page, support email, terms/privacy/refund policies.
