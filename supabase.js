// Configuration Supabase
const SUPABASE_URL = "https://atvmyiylkhwlcfciufhm.supabase.co";
const SUPABASE_KEY = "sb_publishable_QcyXS0iWX0OREAM5hxHRcA_iZWR75GF";

// Client Supabase (chargé via CDN dans les pages HTML)
// On utilise window.supabase.createClient
window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
