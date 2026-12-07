// ============================================================
// 👇 REMPLACEZ CES DEUX LIGNES PAR VOS VRAIES DONNÉES
// ============================================================
const SUPABASE_URL = "https://qryppgaqfvsbubkjxqzu.supabase.co";   // ← Project URL
const SUPABASE_ANON_KEY = "sb_publishable_EUq_7m9vSZGkUbyenN05-g_Caso7Frv""; // ← clé anon public
// ============================================================

async function heartbeat() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/heartbeat`, {
    method: "POST",
    headers: {
      "apikey": SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      "Prefer": "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify({ id: 1, last_update: new Date().toISOString() }),
  });

  if (!res.ok) {
    console.error("Échec heartbeat:", res.status, await res.text());
    process.exit(1);
  }
  console.log(`Heartbeat OK à ${new Date().toISOString()}`);
}

heartbeat();
