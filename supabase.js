// Configuration Supabase
const SUPABASE_URL = "https://qryppgaqfvsbubkjxqzu.supabase.co";
const SUPABASE_KEY = "sb_publishable_EUq_7m9vSZGkUbyenN05-g_Caso7Frv";

// Client Supabase (chargé via CDN dans les pages HTML)
// On utilise window.supabase.createClient
window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
