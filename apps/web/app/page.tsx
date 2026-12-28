import { getEvents, formatPrice, formatDate } from './lib';

export const dynamic = 'force-dynamic';

const CATEGORIES = ['All', 'Conference', 'Concert', 'Workshop', 'Community', 'Sports', 'Food'];

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; city?: string }>;
}) {
  const { q = '', category = '', city = '' } = await searchParams;
  const events = await getEvents({ q, city, category: category === 'All' ? '' : category });
  const totalSold = events.reduce((s, e) => s + (e.sold || 0), 0);

  return (
    <main className="wrap">
      <section className="hero">
        <span className="eyebrow">🎟️ Conferences · Concerts · Workshops</span>
        <h1>Find your next <span className="grad">unforgettable</span> event</h1>
        <p>Discover conferences, concerts, workshops and community events near you — book in minutes, check in with a QR code.</p>
        <form className="searchbar" action="/" method="get">
          <input name="q" placeholder="Search events…" defaultValue={q} aria-label="Search events" />
          <input name="city" placeholder="City" defaultValue={city} aria-label="City" />
          <button type="submit">Search</button>
        </form>
        <div className="chips">
          {CATEGORIES.map(c => (
            <a key={c} className={`chip${(category || 'All') === c ? ' active' : ''}`}
               href={c === 'All' ? '/' : `/?category=${encodeURIComponent(c)}`}>{c}</a>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>{q || city || category ? 'Search results' : 'Trending events'}</h2>
            <p className="sub">Live from the Eventra API{totalSold ? ` · ${totalSold.toLocaleString('en-IN')} tickets sold so far` : ''}</p>
          </div>
          {(q || city || category) && <a className="btn ghost" href="/">Clear filters</a>}
        </div>

        {events.length === 0 ? (
          <div className="empty">
            <p style={{ fontSize: '2rem', margin: '0 0 8px' }}>🔍</p>
            <p><b>No events found.</b><br />
            Try a different search — or the free-tier API may be waking up. Refresh in a minute.</p>
          </div>
        ) : (
          <div className="grid">
            {events.map(e => {
              const d = formatDate(e.startsAt);
              const pct = e.capacity ? Math.min(100, Math.round(((e.sold || 0) / e.capacity) * 100)) : null;
              return (
                <article className="card" key={e.id}>
                  <div className="top">
                    <span className="badge">{e.category}</span>
                    <div className="datebox"><b>{d.day}</b><small>{d.month}</small></div>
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
                    <a className="btn" href="/organizer">Book tickets</a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="section">
        <h2>Built for everyone</h2>
        <p className="sub">One platform, three interfaces — each designed for its job.</p>
        <div className="feature-grid">
          <div className="feature"><div className="icon">🙋</div><h3>Attendees</h3>
            <p>Discover, book, pay and check in with a QR ticket — on web, Android and iOS.</p></div>
          <div className="feature"><div className="icon">🎤</div><h3>Organizers</h3>
            <p>Create events, ticket tiers and coupons, scan check-ins, track payouts. <a href="/organizer" style={{ color: 'var(--brand)', fontWeight: 700 }}>Open Studio →</a></p></div>
          <div className="feature"><div className="icon">🛡️</div><h3>Admins</h3>
            <p>Approvals, users, orders, refunds and audit logs in one console. <a href="/admin" style={{ color: 'var(--brand)', fontWeight: 700 }}>Open Console →</a></p></div>
        </div>
      </section>
    </main>
  );
}
