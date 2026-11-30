import { DemoFormData, Language } from '../types';

// Publishable (browser-safe) Supabase credentials. Override at build time with
// VITE_SUPABASE_URL / VITE_SUPABASE_PUBLISHABLE_KEY if the project changes.
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://xijhcqtpmugovwyosyzg.supabase.co';
const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_hwrjOMKIANpumJeKwtY52A_QMRgEna2';

export interface LeadResult {
  ok: boolean;
  code?: string;
  message?: string;
}

/**
 * Sends a contact-form lead to Supabase through the submit_landing_lead RPC.
 * Resolves with the server's verdict; only `ok: true` means the lead was stored.
 */
export async function submitLead(form: DemoFormData, language: Language): Promise<LeadResult> {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/submit_landing_lead`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      p_full_name: form.fullName,
      p_phone: form.phone,
      p_email: form.email || null,
      p_organization: form.organization || null,
      p_tournament_type: form.tournamentType || null,
      p_estimated_players: form.estimatedPlayers || null,
      p_tournament_date: form.tournamentDate || null,
      p_notes: form.notes || null,
      p_language: language,
      p_source: 'ecoace.io.vn',
    }),
  });
  let result: LeadResult = { ok: false };
  try {
    result = (await response.json()) as LeadResult;
  } catch {
    result = { ok: false };
  }
  if (!response.ok) return { ok: false, code: `HTTP_${response.status}` };
  return result;
}
