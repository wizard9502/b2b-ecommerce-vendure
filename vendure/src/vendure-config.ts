import {
    VendureConfig,
    DefaultJobQueuePlugin,
    DefaultSearchPlugin,
    dummyPaymentHandler,
} from '@vendure/core';
import { AdminUiPlugin } from '@vendure/admin-ui-plugin';
import { AssetServerPlugin } from '@vendure/asset-server-plugin';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Vendure B2B Multi-Tenant Ecommerce Configuration
 * 
 * Designed for:
 * - Multi-tenant commerce using Vendure Channels
 * - Supabase PostgreSQL database
 * - Production deployment (Railway/Render/Fly.io for backend)
 * - Vercel deployment for static dashboards
 */
export const config: VendureConfig = {
    apiOptions: {
        port: parseInt(process.env.PORT || '3000', 10),
        adminApiPath: 'admin-api',
        shopApiPath: 'shop-api',
        // CORS configured for subdomain dashboards
        cors: {
            origin: process.env.CORS_ORIGINS?.split(',') || [
                // Production subdomains
                'https://admin.yourdomain.com',
                'https://merchant.yourdomain.com',
                'https://referral.yourdomain.com',
            ],
            credentials: true,
        },
    },
    authOptions: {
        tokenMethod: ['bearer', 'cookie'],
        superadminCredentials: {
            identifier: process.env.SUPERADMIN_USERNAME || 'superadmin',
            password: process.env.SUPERADMIN_PASSWORD || 'superadmin',
        },
        cookieOptions: {
            secret: process.env.COOKIE_SECRET || 'cookie-secret',
        },
    },
    // Supabase PostgreSQL Database
    dbConnectionOptions: {
        type: 'postgres',
        host: process.env.SUPABASE_DB_HOST!,
        port: parseInt(process.env.SUPABASE_DB_PORT || '5432', 10),
        database: process.env.SUPABASE_DB_NAME || 'postgres',
        username: process.env.SUPABASE_DB_USER || 'postgres',
        password: process.env.SUPABASE_DB_PASSWORD!,
        ssl: { rejectUnauthorized: false },
        synchronize: process.env.NODE_ENV !== 'production', // Use migrations in production
        logging: false,
    },
    paymentOptions: {
        paymentMethodHandlers: [dummyPaymentHandler],
    },
    plugins: [
        AssetServerPlugin.init({
            route: 'assets',
            assetUploadDir: path.join(__dirname, '../static/assets'),
            // TODO: Configure Supabase S3 storage for production
            // assetStorageStrategy: configureS3AssetStorage({
            //     bucket: 'vendure-assets',
            //     credentials: {
            //         accessKeyId: process.env.SUPABASE_STORAGE_KEY!,
            //         secretAccessKey: process.env.SUPABASE_STORAGE_SECRET!,
            //     },
            //     nativeS3Configuration: {
            //         endpoint: `https://${process.env.SUPABASE_PROJECT_ID}.supabase.co/storage/v1/s3`,
            //         region: 'auto',
            //     }
            // })
        }),
        DefaultJobQueuePlugin.init({ useDatabaseForBuffer: true }),
        DefaultSearchPlugin.init({ bufferUpdates: false, indexStockStatus: true }),
        AdminUiPlugin.init({
            route: 'admin',
            port: 3002,
            adminUiConfig: {
                apiHost: process.env.API_HOST || 'http://localhost',
                apiPort: parseInt(process.env.PORT || '3000', 10),
            },
        }),
    ],
};
