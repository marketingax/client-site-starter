import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getTenantByDomain } from './tenant/getTenant'

export async function middleware(req: NextRequest) {
  const host = req.headers.get('host')

  // If no host, just pass through (shouldn't happen in standard web requests)
  if (!host) return NextResponse.next()

  try {
    // 1. Resolve Tenant from Domain
    // Note: In development (localhost:3000), this lookup might fail if you haven't
    // seeded localhost domains. You might want to hardcode a fallback here for dev.
    const tenant = await getTenantByDomain(host)

    // 2. Clone the request headers and inject context
    const requestHeaders = new Headers(req.headers)
    requestHeaders.set('x-tenant-id', tenant.tenantId)
    requestHeaders.set('x-app-id', tenant.appId)
    requestHeaders.set('x-tenant-plan', tenant.plan || 'free')

    // 3. Return the response with modifed headers
    // This allows Server Components to read 'x-tenant-id' via headers()
    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    })
  } catch (error) {
    console.error('Middleware Tenant Lookup Failed:', error)
    // Option: Rewrite to a 404 page or a specialized error page
    return NextResponse.next() 
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
