# API (via gateway, /api/v1)
Auth: POST /auth/register /auth/login /auth/refresh /auth/logout, POST /auth/otp/request|verify
Users: GET/PATCH /users/me, GET /users/me/tickets, POST /users/me/saved/:eventId
Events: GET /events?q=&city=&category=&from=&to=&page=, GET /events/:id, POST/PATCH/DELETE /events (organizer), POST /events/:id/publish
Bookings: POST /bookings (Idempotency-Key), GET /bookings/:id, POST /bookings/:id/cancel, POST /checkin (QR nonce)
Payments: POST /payments/intent, POST /payments/webhook/:provider, POST /payments/:id/refund (admin/finance)
Admin: GET /admin/dashboard, GET /admin/approvals, POST /admin/events/:id/approve|reject, GET /admin/audit-logs
Errors: {error:{code,message,requestId}}; pagination {data,page,total}. All timestamps UTC ISO-8601.
