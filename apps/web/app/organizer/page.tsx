import { getEvents, formatPrice, formatDate } from '../lib';

export const dynamic = 'force-dynamic';

export default async function Organizer() {
  const events = await getEvents();
  const sold = events.reduce((s, e) => s + (e.sold || 0), 0);
  const revenue = events.reduce((s, e) => s + (e.sold || 0) * e.priceFrom, 0);

  return (
    <main className="wrap">
      <section className="page-head">
        <span className="eyebrow">🎤 Organizer</span>
        <h1>Organizer Studio</h1>
        <p>Create events, ticket tiers and coupons, manage attendees, scan QR check-ins, and track payouts and analytics.</p>
      </section>

      <div className="stats">
        <div className="stat"><b>{events.length}</b><span>Your live events</span></div>
        <div className="stat"><b>{sold.toLocaleString('en-IN')}</b><span>Tickets sold</span></div>
        <div className="stat"><b>₹{revenue.toLocaleString('en-IN')}</b><span>Gross ticket value</span></div>
      </div>

      <section className="section">
        <h2>Your events</h2>
        <p className="sub">Performance at a glance, live from the Eventra API.</p>
        {events.length === 0 ? (
          <div className="empty"><p><b>No events yet.</b><br />Create your first event to start selling tickets.</p></div>
        ) : (
          <div className="grid">
            {events.map(e => {
              const d = formatDate(e.startsAt);
              const pct = e.capacity ? Math.min(100, Math.round(((e.sold || 0) / e.capacity) * 100)) : null;
              return (
                <article className="card" key={e.id}>
                  <div className="top">
                    <span className="badge">{e.category}</span>
                    <span className="pill ok">{e.status || 'published'}</span>
                  </div>
                  <h3>{e.title}</h3>
                  <p className="meta">📍 {e.venue}, {e.city}<br />🗓️ {d.full}</p>
                  {pct !== null && (
                    <>
                      <div className="progress"><i style={{ width: `${pct}%` }} /></div>
                      <p className="progress-note">{pct}% booked · {(e.sold || 0).toLocaleString('en-IN')} of {(e.capacity || 0).toLocaleString('en-IN')} seats</p>
                    </>
                  )}
                  <div className="price-row">
                    <span className="price"><small>from </small>{formatPrice(e)}</span>
                    <a className="btn ghost" href="/">View listing</a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="section">
        <h2>Studio tools</h2>
        <p className="sub">Everything you need to run a sold-out event.</p>
        <div className="feature-grid">
          <div className="feature"><div className="icon">➕</div><h3>Create event</h3><p>Venue, schedule, capacity and cover — published after admin approval.</p></div>
          <div className="feature"><div className="icon">🎫</div><h3>Ticket tiers</h3><p>Early-bird, regular and VIP tiers with coupons and waitlists.</p></div>
          <div className="feature"><div className="icon">📷</div><h3>QR check-in</h3><p>Scan attendee tickets at the door from the mobile app.</p></div>
          <div className="feature"><div className="icon">📈</div><h3>Analytics &amp; payouts</h3><p>Sales curves, attendee insights and payout tracking.</p></div>
        </div>
      </section>
    </main>
  );
}
