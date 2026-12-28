import { getEvents, formatPrice, formatDate } from '../lib';

export const dynamic = 'force-dynamic';

export default async function Admin() {
  const events = await getEvents();
  const capacity = events.reduce((s, e) => s + (e.capacity || 0), 0);
  const sold = events.reduce((s, e) => s + (e.sold || 0), 0);
  const revenue = events.reduce((s, e) => s + (e.sold || 0) * e.priceFrom, 0);

  return (
    <main className="wrap">
      <section className="page-head">
        <span className="eyebrow">🛡️ Admin</span>
        <h1>Admin Console</h1>
        <p>KPIs, approval queue, users, events, orders, payments &amp; refunds, disputes, CMS and audit logs. Route-guarded by role=admin.</p>
      </section>

      <div className="stats">
        <div className="stat"><b>{events.length}</b><span>Published events</span></div>
        <div className="stat"><b>{sold.toLocaleString('en-IN')}</b><span>Tickets sold</span></div>
        <div className="stat"><b>{capacity.toLocaleString('en-IN')}</b><span>Total capacity</span></div>
        <div className="stat"><b>₹{revenue.toLocaleString('en-IN')}</b><span>Gross ticket value</span></div>
      </div>

      <section className="section">
        <h2>Events</h2>
        <p className="sub">Live from the Eventra API.</p>
        {events.length === 0 ? (
          <div className="empty"><p><b>No events yet.</b><br />The free-tier API may be waking up — refresh in a minute.</p></div>
        ) : (
          <table>
            <thead><tr><th>Event</th><th>When</th><th>City</th><th>Sold</th><th>From</th><th>Status</th></tr></thead>
            <tbody>
              {events.map(e => (
                <tr key={e.id}>
                  <td><b>{e.title}</b><br /><span style={{ color: 'var(--muted)' }}>{e.category} · {e.venue}</span></td>
                  <td>{formatDate(e.startsAt).full}</td>
                  <td>{e.city}</td>
                  <td>{(e.sold || 0).toLocaleString('en-IN')} / {(e.capacity || 0).toLocaleString('en-IN')}</td>
                  <td>{formatPrice(e)}</td>
                  <td><span className="pill ok">{e.status || 'published'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="section">
        <h2>Moderation &amp; operations</h2>
        <p className="sub">Everything an admin needs, one click away.</p>
        <div className="feature-grid">
          <div className="feature"><div className="icon">✅</div><h3>Approval queue</h3><p>Review organizer-submitted events before they go live.</p></div>
          <div className="feature"><div className="icon">👥</div><h3>Users &amp; roles</h3><p>Attendees, organizers and admins with RBAC claims.</p></div>
          <div className="feature"><div className="icon">💳</div><h3>Payments &amp; refunds</h3><p>Razorpay/Stripe orders, webhooks, refunds and invoices.</p></div>
          <div className="feature"><div className="icon">🧾</div><h3>Audit logs</h3><p>Every admin action, recorded and searchable.</p></div>
        </div>
      </section>
    </main>
  );
}
