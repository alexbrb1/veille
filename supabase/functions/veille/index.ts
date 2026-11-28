// Veille : seule porte d'entrée vers la sauvegarde en ligne (fonction Supabase, sans vérification de jeton).
// Elle construit elle-même l'appel à la base à partir de quatre champs connus : l'appelant ne peut
// ni filtrer la réponse ni faire annuler la transaction qui compte les codes faux.
import { createClient } from 'jsr:@supabase/supabase-js@2';

const base = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const texte = (v: unknown) => (typeof v === 'string' ? v : null);

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return Response.json({ etat: 'refus' }, { status: 405, headers: cors });
  let c: Record<string, unknown> = {};
  try { c = await req.json(); } catch { /* corps illisible : traité comme vide, la base refusera */ }
  const qui = { p_nom: texte(c?.nom), p_code: texte(c?.code) };
  const ecrire = c?.action === 'ecrire';
  const { data, error } = ecrire
    ? await base.rpc('veille_ecrire', { ...qui, p_donnees: c.donnees ?? null, p_acces: texte(c.acces) })
    : await base.rpc('veille_lire', qui);
  if (error) return Response.json({ etat: 'panne' }, { status: 500, headers: cors });
  return Response.json(ecrire ? { etat: data } : data, { headers: cors });
});
