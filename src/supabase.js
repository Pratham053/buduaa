import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

let client = null;
try {
  if (url && key) client = createClient(url, key);
} catch (error) {
  console.error("Check .env.local:", error.message);
}

export const supabase = client;