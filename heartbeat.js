// ============================================================
// 👇 REMPLACEZ CES DEUX LIGNES PAR VOS VRAIES DONNÉES
// ============================================================
const SUPABASE_URL = "https://imdzzgddztzvtehqrcmu.supabase.co";   // ← Project URL
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImltZHp6Z2RkenR6dnRlaHFyY211Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMxNjk5NzMsImV4cCI6MjEwODc0NTk3M30.vU49y12XOXRDef0FQXF7RFLh5zQheVG8Vp9qQb7n46U"; // ← clé anon public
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
