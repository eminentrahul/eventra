# Architecture
Clients (Web Next.js SSR/SEO, Expo iOS/Android) → CDN/WAF → API Gateway (auth, rate-limit, routing) → services.
Sync: REST/JSON (OpenAPI in docs/API.md). Async: RabbitMQ domain events (EventPublished, BookingConfirmed, PaymentCaptured, RefundIssued) → notifications/analytics/search indexing. Saga for booking+payment with compensating refund/release-hold.
Database-per-service (Postgres), Redis cache + distributed locks, S3+CDN media, OpenSearch for discovery.
Deploy: containers → Kubernetes (HPA, PDB, ingress TLS) or ECS; Terraform in infra/. CI/CD: GitHub Actions (lint/test/build/scan/deploy staging→prod with approval).
Observability: structured JSON logs, /health /ready /metrics, OpenTelemetry traces, alerting on error-rate/latency/queue depth.
