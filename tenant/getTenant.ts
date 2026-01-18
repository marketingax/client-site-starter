import { createClient } from '@supabase/supabase-js'

// Note: These environment variables must be present in your application
// or this file won't work.
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function getTenantByDomain(domain: string) {
  // We query the 'apps' table to find a matching domain.
  // We also join with 'tenants' to get the plan details.
  const { data, error } = await supabase
    .from('apps')
    .select(`
      id,
      name,
      tenant_id,
      tenants (
        id,
        name,
        plan
      )
    `)
    .eq('domain', domain)
    .single()

  if (error || !data) {
    throw new Error(`Tenant not found for domain: ${domain}`)
  }

  // TypeScript note: 'data.tenants' is an object or array depending on the relationship.
  // We cast to any or define an interface to avoid TS warnings in strict mode.
  const tenantData = data.tenants as any;

  return {
    appId: data.id,
    appName: data.name,
    tenantId: data.tenant_id,
    tenantName: tenantData.name,
    plan: tenantData.plan
  }
}
