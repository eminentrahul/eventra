# Eventra — Event Management Platform

Production-oriented monorepo: **Web (Next.js) + Android/iOS (Expo React Native) + Microservices (Node.js)**.
Separate interfaces for **Attendees (User)**, **Organizers**, and **Admins** (RBAC).

## Live demo

- **Web app:** https://eventra-ten-ashy.vercel.app/ (admin: [/admin](https://eventra-ten-ashy.vercel.app/admin))
- **API:** https://eventra-api-z81q.onrender.com/health · [events](https://eventra-api-z81q.onrender.com/api/v1/events)

Deployed free: web on Vercel, all 9 microservices packed into a single
Render container (`infra/render/`). The free API instance sleeps after
inactivity, so the first request can take ~50 seconds to wake; services
currently use in-memory data, so events reset on restart.

## Quick start (local)
```bash
cp .env.example .env
docker compose up --build
# Web: http://localhost:3000  Gateway: http://localhost:8080/health
cd apps/mobile && npm install && npx expo start   # scan QR with Expo Go / dev build
```

## Services
| Service | Port | Responsibility |
|---|---|---|
| api-gateway | 8080 | Routing, rate-limit, auth verification, request-id |
| auth | 3001 | Register/login/refresh, JWT, OTP-ready, RBAC claims |
| users | 3002 | Profiles, preferences, saved events, follows |
| events | 3003 | Events, venues, categories, ticket tiers, search/filter |
| bookings | 3004 | Orders, reservations (hold TTL), tickets, QR check-in, waitlist |
| payments | 3005 | Razorpay/Stripe adapter, webhooks, refunds, invoices |
| notifications | 3006 | Email/SMS/push (FCM/APNs), templates, reminders |
| media | 3007 | Image upload presign (S3), moderation hook |
| analytics | 3008 | Organizer/admin metrics, exports |

Data: PostgreSQL (database-per-service), Redis (cache/locks/rate-limit), RabbitMQ (events), S3 (media), OpenSearch (optional).
See `docs/` for architecture, API, security, deployment and store-release checklists.
