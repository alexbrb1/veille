// Veille : seule porte d'entrée vers la sauvegarde en ligne (fonction Supabase publique, sans vérification de jeton).
// Elle construit elle-même l'appel à la base à partir de quatre champs connus : l'appelant ne peut
// ni filtrer la réponse ni faire annuler la transaction qui compte les codes faux.
import { withSupabase } from "jsr:@supabase/server@^1";

const texte = (v: unknown) => (typeof v === "string" ? v : null);

export default {
  fetch: withSupabase({ auth: "none" }, async (req, ctx) => {
    if (req.method !== "POST") return Response.json({ etat: "refus" }, { status: 405 });
    let c: Record<string, unknown> | null = null;
    try { c = await req.json(); } catch { /* corps illisible : traité comme vide, la base refusera */ }
    const qui = { p_nom: texte(c?.nom), p_code: texte(c?.code) };
    const ecrire = c?.action === "ecrire";
    const { data, error } = ecrire
      ? await ctx.supabaseAdmin.rpc("veille_ecrire", { ...qui, p_donnees: c?.donnees ?? null, p_acces: texte(c?.acces) })
      : await ctx.supabaseAdmin.rpc("veille_lire", qui);
    if (error) return Response.json({ etat: "panne" }, { status: 500 });
    return Response.json(ecrire ? { etat: data } : data);
  }),
};
