// ──────────────────────────────────────────────
// Supabase Configuration
// Replace the placeholder values below with your
// actual Supabase project URL and anon (public) key.
// You can find these in your Supabase dashboard:
//   Settings → API → Project URL / anon key
// ──────────────────────────────────────────────

const SUPABASE_URL = "https://czwfwgljmcquguyatjmr.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN6d2Z3Z2xqbWNxdWd1eWF0am1yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwNzEzODAsImV4cCI6MjA5MTY0NzM4MH0.p8O5H5oNhyO-IhOESBZSWVq0Cbbb0WoB61WxXl-GkdY";

// Initialize the Supabase client
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
