
const SUPABASE_URL = "https://zpjlzdnsvstqxrdjbygf.supabase.co/rest/v1/";
const SUPABASE_PUBLISHABLE_KEY = 
"sb_publishable_hmgUqNgSsfJuuD-K9giq-w_FeDAln5E";
const { createClient } = supabase;
const morifySupabase = createClient(
SUPABASE_URL,
SUPABASE_PUBLISHABLE_KEY
);
console.log("Morify Supabase client:",morifySupabase);
