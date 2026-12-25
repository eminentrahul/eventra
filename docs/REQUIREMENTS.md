# Requirements (minor → major)
## Roles & permissions (RBAC)
- Guest: browse/search, view event, share. User/Attendee: book, pay, tickets+QR, wishlist, reviews, refunds request, notifications prefs.
- Organizer: create/edit/publish events, ticket tiers, coupons, attendees, check-in scanner, payouts, analytics.
- Admin: approve/reject events & organizers, users, categories, venues, payments/refunds, disputes, content moderation, audit logs, feature flags, system health.
- Support/Finance (scoped admin sub-roles), Venue manager (optional).
## User flows
Onboarding (email/phone OTP, Google/Apple), discovery (search, filters: date/city/category/price/online, map, trending, personalized), event detail (agenda, speakers, venue map, FAQs, policies), checkout (tier, qty, coupon, GST invoice, UPI/cards/netbanking/wallets), ticket wallet (QR, transfer, add-to-calendar, offline), reminders, live updates, reviews, support chat/tickets.
## Admin flows
Dashboard KPIs, approval queue, event/user/order/payment tables (search, bulk, export CSV), refund/dispute handling, coupon/category/banner CMS, notification broadcast, audit trail, role management.
## Non-functional
Accessibility WCAG 2.2 AA, i18n + RTL-ready, dark mode, responsive/PWA, offline ticket cache, <2.5s LCP, pagination, idempotency keys on payments/bookings, optimistic locking on inventory, audit logs, GDPR/DPDP consent + data export/delete, backups PITR, observability (logs/metrics/traces), rate limiting, WAF, secrets manager.
## Edge cases
Sold out/waitlist, payment success but booking fail (saga + compensation), duplicate webhook, refund partial, event reschedule/cancel → auto-notify + refund policy, timezone handling (store UTC, display local), QR replay prevention (single-use nonce), oversell prevention (row lock + hold expiry).
