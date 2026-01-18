// auth/requireAuth.ts
import { createServerSupabaseClient } from '../lib/supabaseServer'
import { redirect } from 'next/navigation'

export async function requireAuth() {
  const supabase = createServerSupabaseClient()
  
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) {
    redirect('/login')
  }

  return session
}
