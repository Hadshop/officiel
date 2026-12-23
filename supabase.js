// Configuration Supabase
const SUPABASE_URL = "https://kegjufhboycjzfnuvelh.supabase.co";
const SUPABASE_KEY = "sb_publishable_Bp36Ru8OAMzggd-8QGEfWg_m39ZYQmg	
";

// Client Supabase (chargé via CDN dans les pages HTML)
// On utilise window.supabase.createClient
window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
