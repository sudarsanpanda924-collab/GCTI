"use client";

import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseBrowserEnv } from "@/lib/supabase/env";

export function createClient() {
  const env = getSupabaseBrowserEnv();

  if (!env) {
    return null;
  }

  return createBrowserClient(env.url, env.key);
}
