// Configuration Supabase
const SUPABASE_URL = "https://rzlgbvgncwlrobbbrxzj.supabase.co";
const SUPABASE_KEY = "sb_publishable_p9JhNErl4HkJmgFHSFhhXA_E2XP08Rk";

// Client Supabase (chargé via CDN dans les pages HTML)
// On utilise window.supabase.createClient
window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
