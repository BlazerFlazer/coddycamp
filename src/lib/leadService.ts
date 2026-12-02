/**
 * Lead submission service — MOCK.
 *
 * No backend exists yet. `submitLead` simulates a network call and stores the
 * request ONLY in this browser's localStorage. It never sends data anywhere.
 * To integrate a real API, replace the body of `submitLead` with a fetch() to
 * your endpoint (e.g. POST /api/leads) and keep the same return contract.
 */
export type Lead = { name: string; phone: string; age: number; course: string };
export type LeadResult = { ok: true; id: string } | { ok: false; error: string };

const KEY = 'coddycamp.leads.mock';

export async function submitLead(lead: Lead): Promise<LeadResult> {
  await new Promise((r) => setTimeout(r, 900));
  // Test hook: a name of "error" simulates a server failure so the error state can be checked.
  if (lead.name.trim().toLowerCase() === 'error') return { ok: false, error: 'mock-failure' };
  const id = `mock-${Date.now().toString(36)}`;
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]') as unknown[];
    list.push({ id, ...lead, createdAt: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    return { ok: false, error: 'storage' };
  }
  return { ok: true, id };
}

/** Formats digits after +998 as "XX XXX XX XX". */
export function formatUzPhone(raw: string): string {
  let d = raw.replace(/\D/g, '');
  if (d.startsWith('998')) d = d.slice(3);
  d = d.slice(0, 9);
  const parts = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean);
  return '+998 ' + parts.join(' ');
}

export const isValidUzPhone = (v: string) => /^\+998 \d{2} \d{3} \d{2} \d{2}$/.test(v);
