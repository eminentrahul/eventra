#!/bin/sh
set -e
export AUTH_URL=http://127.0.0.1:3001 USERS_URL=http://127.0.0.1:3002 EVENTS_URL=http://127.0.0.1:3003 BOOKINGS_URL=http://127.0.0.1:3004 PAYMENTS_URL=http://127.0.0.1:3005 ANALYTICS_URL=http://127.0.0.1:3008
for svc in auth users events bookings payments notifications media analytics; do
  env -u PORT node "services/$svc/src/index.js" &
done
exec node services/api-gateway/src/index.js
