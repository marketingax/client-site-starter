// auth/requireAuth.ts
import { createSupabaseServerClient } from '../lib/supabaseServer'
import { redirect } from 'next/navigation'

export async function requireAuth() {
  const supabase = createSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return user
}
