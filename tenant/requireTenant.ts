import { headers } from 'next/headers'

// Use this helper in Server Components, Server Actions, or API Routes
// to strictly ensure the request is running in a valid tenant context.
export function requireTenant() {
  const headersList = headers()
  
  const tenantId = headersList.get('x-tenant-id')
  const appId = headersList.get('x-app-id')
  const plan = headersList.get('x-tenant-plan')

  if (!tenantId || !appId) {
    // This should only happen if Middleware failed or was bypassed.
    throw new Error('Tenant context missing. Ensure middleware is active.')
  }

  return { 
    tenantId, 
    appId,
    plan
  }
}
