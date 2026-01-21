import { bootstrap, runMigrations } from '@vendure/core';
import { config } from './vendure-config';

/**
 * Bootstrap the Vendure server
 * 
 * This starts the Vendure e-commerce server with:
 * - Admin API at /admin-api
 * - Shop API at /shop-api
 * - Admin UI at /admin
 */
runMigrations(config)
    .then(() => bootstrap(config))
    .then(() => {
        console.log('🚀 Vendure server started!');
        console.log(`📊 Admin UI: http://localhost:${process.env.PORT || 3000}/admin`);
        console.log(`🔧 Admin API: http://localhost:${process.env.PORT || 3000}/admin-api`);
        console.log(`🛒 Shop API: http://localhost:${process.env.PORT || 3000}/shop-api`);
    })
    .catch((err) => {
        console.error('Failed to start Vendure server:', err);
        process.exit(1);
    });
