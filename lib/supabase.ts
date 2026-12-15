import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/**
 * Supabase client, or `null` when the env vars aren't set yet (e.g. before the
 * publishable key is pasted in). We deliberately don't throw here so the page
 * can still render — callers treat a null client as "can't reach Supabase".
 */
export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

/** Public Storage bucket that holds the gallery images (flat folder of WebP). */
export const PHOTO_BUCKET = "photos";
