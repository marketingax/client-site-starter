// Server-side Supabase clients. Two flavors:
//
// 1. createSupabaseServerClient() — reads the signed-in user's cookies.
//    Use in Server Components and Route Handlers that operate as the logged-in
//    user. Their tenant membership is read by RLS automatically.
//
// 2. createSupabaseAnonClient() — no session, no cookies. Use for public endpoints
//    like contact/inquiry forms where RLS allows anonymous INSERT.
//
// NEITHER client uses the service-role key. Tenant sites never use it.
// Requires: npm install @supabase/ssr @supabase/supabase-js

import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

export function createSupabaseServerClient() {
  const cookieStore = cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get: (name: string) => cookieStore.get(name)?.value,
        set: (name: string, value: string, options: CookieOptions) => {
          try { cookieStore.set({ name, value, ...options }); } catch {}
        },
        remove: (name: string, options: CookieOptions) => {
          try { cookieStore.set({ name, value: '', ...options }); } catch {}
        },
      },
    }
  );
}

export function createSupabaseAnonClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false } }
  );
}
