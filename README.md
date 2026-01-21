# B2B Multi-Tenant Ecommerce Platform

A headless B2B ecommerce platform built with **Vendure**, **Supabase**, and **Vercel**.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        VERCEL                                │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        │
│  │    Admin     │ │   Merchant   │ │   Referral   │        │
│  │  Dashboard   │ │  Dashboard   │ │  Dashboard   │        │
│  │              │ │    (PWA)     │ │              │        │
│  └──────────────┘ └──────────────┘ └──────────────┘        │
│   admin.domain    merchant.domain   referral.domain         │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│               RAILWAY / RENDER / FLY.IO                      │
│  ┌──────────────────────────────────────────────────────┐  │
│  │               Vendure Server                          │  │
│  │         api.domain.com/admin-api                      │  │
│  │         api.domain.com/shop-api                       │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                       SUPABASE                               │
│  ┌──────────────────┐  ┌──────────────────┐                │
│  │    PostgreSQL    │  │   S3 Storage     │                │
│  │    Database      │  │   for Assets     │                │
│  └──────────────────┘  └──────────────────┘                │
└─────────────────────────────────────────────────────────────┘
```

## Project Structure

```
/
├── vendure/                    # Vendure backend server
│   ├── src/
│   │   ├── vendure-config.ts   # Main configuration
│   │   ├── index.ts            # Entry point
│   │   └── plugins/            # Custom plugins
│   └── package.json
├── apps/
│   ├── merchant-dashboard/     # Merchant Dashboard (React PWA)
│   └── referral-dashboard/     # Referral Dashboard (React)
└── package.json                # Root workspace
```

## Deployment

### Vendure Backend (Railway/Render/Fly.io)

1. Create a new project on Railway/Render
2. Connect your git repository
3. Set build command: `cd vendure && npm install && npm run build`
4. Set start command: `cd vendure && npm run start`
5. Add environment variables from `vendure/.env.example`

### Dashboards (Vercel)

Each dashboard is deployed as a separate Vercel project:

1. **Merchant Dashboard**: Deploy `apps/merchant-dashboard`
   - Domain: `merchant.yourdomain.com`
   - Set `VITE_API_URL` env var
   
2. **Referral Dashboard**: Deploy `apps/referral-dashboard`
   - Domain: `referral.yourdomain.com`
   - Set `VITE_API_URL` env var

## Multi-Tenancy

This platform uses Vendure's **Channels** feature for multi-tenancy:

- Each merchant gets their own Channel
- Products, orders, and customers are isolated per Channel
- Merchants can only access their own data
- Admin has access to all Channels

## Environment Variables

### Vendure Backend

```env
# Supabase Database
SUPABASE_DB_HOST=your-project.supabase.co
SUPABASE_DB_PASSWORD=your-password

# Auth
SUPERADMIN_USERNAME=superadmin
SUPERADMIN_PASSWORD=secure-password
COOKIE_SECRET=random-32-char-string

# CORS
CORS_ORIGINS=https://admin.domain.com,https://merchant.domain.com
```

### Dashboards

```env
VITE_API_URL=https://api.yourdomain.com
```

## Next Steps

1. Configure Supabase project and add credentials
2. Deploy Vendure backend to Railway/Render
3. Deploy dashboards to Vercel with subdomain configuration
4. Set up custom domains and SSL

## Tech Stack

- **Backend**: Vendure, NestJS, GraphQL, TypeScript
- **Database**: PostgreSQL (Supabase)
- **Storage**: Supabase S3-compatible storage
- **Dashboards**: React, Vite, TypeScript
- **Mobile**: PWA with service worker caching
- **Hosting**: Vercel (static) + Railway/Render/Fly.io (backend)
