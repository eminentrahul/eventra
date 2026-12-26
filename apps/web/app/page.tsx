export const dynamic = 'force-dynamic';
type EventItem = { id: string; title: string; city: string; category: string; startsAt: string; venue: string; priceFrom: number; currency: string };
async function getEvents(): Promise<EventItem[]> {
  const api = process.env.NEXT_PUBLIC_API_URL || 'https://eventra-api-z81q.onrender.com/api/v1';
  try {
    const r = await fetch(`${api}/events`, { cache: 'no-store' });
    if (!r.ok) return [];
    const d = await r.json();
    return d.data || [];
  } catch { return []; }
}
export default async function Home() {
  const events = await getEvents();
  return (<main style={{ maxWidth: 1100, margin: '0 auto', padding: 24 }}>
    <h1>Eventra</h1><p>Discover conferences, concerts, workshops and community events near you.</p>
    <nav><a href="/admin">Admin</a> · <a href="/organizer">Organizer</a></nav>
    <section><h2>Trending events</h2>
      {events.length === 0 ? <p>No events yet — the API may be waking up (free tier). Refresh in a minute.</p> :
        events.map(e => (<article key={e.id} style={{ border: '1px solid #ddd', borderRadius: 12, padding: 16, marginBottom: 12 }}>
          <h3 style={{ margin: '0 0 4px' }}>{e.title}</h3>
          <p style={{ margin: 0 }}>{e.category} · {e.city} · {e.venue}</p>
          <p style={{ margin: '4px 0 0' }}>{new Date(e.startsAt).toLocaleString('en-IN')} · from {e.currency} {e.priceFrom}</p>
        </article>))}
    </section>
  </main>);
}
