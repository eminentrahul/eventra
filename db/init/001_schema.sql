-- Database-per-service in prod; single DB with schemas for local dev.
CREATE SCHEMA IF NOT EXISTS auth; CREATE SCHEMA IF NOT EXISTS events; CREATE SCHEMA IF NOT EXISTS bookings; CREATE SCHEMA IF NOT EXISTS payments;
CREATE TABLE auth.users(id UUID PRIMARY KEY, name TEXT, email CITEXT UNIQUE, password_hash TEXT, role TEXT CHECK(role IN ('user','organizer','admin','support','finance')), created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE events.events(id UUID PRIMARY KEY, organizer_id UUID, title TEXT NOT NULL, description TEXT, category TEXT, city TEXT, venue TEXT, starts_at TIMESTAMPTZ NOT NULL, ends_at TIMESTAMPTZ, status TEXT DEFAULT 'draft', capacity INT, created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE events.ticket_tiers(id UUID PRIMARY KEY, event_id UUID REFERENCES events.events(id), name TEXT, price_paise INT NOT NULL, quantity INT NOT NULL, sold INT DEFAULT 0);
CREATE TABLE bookings.bookings(id UUID PRIMARY KEY, user_id UUID, event_id UUID, tier_id UUID, qty INT, amount_paise INT, status TEXT, idempotency_key TEXT UNIQUE, qr_nonce UUID UNIQUE, checked_in_at TIMESTAMPTZ, created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE payments.payments(id UUID PRIMARY KEY, booking_id UUID, provider TEXT, provider_order_id TEXT UNIQUE, amount_paise INT, status TEXT, created_at TIMESTAMPTZ DEFAULT now());
CREATE INDEX idx_events_search ON events.events(status, city, category, starts_at);
