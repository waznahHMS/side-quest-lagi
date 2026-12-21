import {createClient} from "@supabase/supabase-js";
export function getSupabaseClient(){const url=process.env.NEXT_PUBLIC_SUPABASE_URL;const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;return url&&key?createClient(url,key):null;}
// Demo mode intentionally does not call this client. Connect authenticated workflows only after RLS and RPC tests.
