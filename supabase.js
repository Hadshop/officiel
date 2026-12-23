// Configuration Supabase
const SUPABASE_URL = "https://atvmyiylkhwlcfciufhm.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF0dm15aXlsa2h3bGNmY2l1ZmhtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc4NzM2MjYsImV4cCI6MjExMzQ0OTYyNn0.SoaJqcqFDUhghSCKi-_bcrh-N4s646oJjcMoEvl7xIA";

// Client Supabase (chargé via CDN dans les pages HTML)
// On utilise window.supabase.createClient
window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
