// ============================================================
// 👇 VOS VRAIES DONNÉES
// ============================================================
const SUPABASE_URL = "https://imdzzgddztzvtehqrcmu.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_HNqA5vql1ByTg605I0GZtg_pS1UalsNeyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImltZHp6Z2RkenR6dnRlaHFyY211Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMxNjk5NzMsImV4cCI6MjEwODc0NTk3M30.vU49y12XOXRDef0FQXF7RFLh5zQheVG8Vp9qQb7n46U"; // (Pensez à utiliser la clé eyJ... si ça bloque)
// ============================================================

async function heartbeat() {
  const maintenant = new Date().toLocaleTimeString();
  
  try {
    // 1. MISE À JOUR (écrase la date précédente)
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
      console.error(`[${maintenant}] ❌ Échec heartbeat (HTTP ${res.status}):`, await res.text());
      return; 
    }

    // 2. LECTURE (pour vérifier que la modification a bien eu lieu)
    const verif = await fetch(`${SUPABASE_URL}/rest/v1/heartbeat?id=eq.1`, {
      method: "GET",
      headers: {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
      },
    });

    const data = await verif.json();
    
    if (data && data.length > 0) {
      // On affiche l'heure enregistrée dans Supabase (format local)
      const dateSupabase = new Date(data[0].last_update).toLocaleTimeString();
      console.log(`[${maintenant}] ✅ Heartbeat OK - Date dans Supabase : ${dateSupabase}`);
    }

  } catch (error) {
    console.error(`[${maintenant}] ⚠️ Erreur réseau:`, error.message);
  }
}

// --- LANCEMENT ---
console.log("🚀 Démarrage du Heartbeat (toutes les 1 minute)...");
heartbeat(); // Premier lancement immédiat

// Répétition toutes les 60 000 ms (1 minute)
setInterval(heartbeat, 60000);
