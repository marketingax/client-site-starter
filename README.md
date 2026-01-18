# Client Site Starter

This repo is a template for client websites.

## Architecture
- Multi-tenant Supabase backend
- Tenant resolution via domain
- Role-based access control (RLS)
- Safe for isolated client deployments

## Setup
1. Copy `.env.example` → `.env.local`
2. Set Supabase keys
3. Add domain → apps table
4. Deploy to Vercel

## Rules
- Never hardcode tenant IDs
- Always use `requireTenant()`
- Never bypass RLS

## Structure
- `app/`: Next.js App Router folders
- `tenant/`: Tenant context logic (getTenant, requireTenant)
- `auth/`: Authentication guards
- `ui/`: Shared components
- `lib/`: Supabase helpers
