// =====================================
// VERSE - SUPABASE CONNECTION
// =====================================

const SUPABASE_URL = "https://esbxhionwmzvhhbgmpvd.supabase.co";

const SUPABASE_KEY = "sb_publishable_icS4oD3cXGf8o0IME9pSow_SmJTA18N";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

window.verseSupabase = supabaseClient;

console.log("VERSE Database Connected!");