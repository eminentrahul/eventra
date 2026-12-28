export type EventItem = {
  id: string; title: string; city: string; category: string; startsAt: string;
  venue: string; priceFrom: number; currency: string; status?: string;
  capacity?: number; sold?: number;
};

const API = process.env.NEXT_PUBLIC_API_URL || 'https://eventra-api-z81q.onrender.com/api/v1';

export async function getEvents(params: Record<string, string> = {}): Promise<EventItem[]> {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString();
  try {
    const r = await fetch(`${API}/events${qs ? `?${qs}` : ''}`, { cache: 'no-store' });
    if (!r.ok) return [];
    const d = await r.json();
    return d.data || [];
  } catch { return []; }
}

export function formatPrice(e: EventItem): string {
  const symbol = e.currency === 'INR' ? '₹' : `${e.currency} `;
  return `${symbol}${e.priceFrom.toLocaleString('en-IN')}`;
}

export function formatDate(iso: string): { day: string; month: string; full: string } {
  const d = new Date(iso);
  return {
    day: d.toLocaleDateString('en-IN', { day: 'numeric', timeZone: 'Asia/Kolkata' }),
    month: d.toLocaleDateString('en-IN', { month: 'short', timeZone: 'Asia/Kolkata' }),
    full: d.toLocaleString('en-IN', {
      weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
      hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata',
    }),
  };
}
