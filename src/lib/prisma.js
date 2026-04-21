const path = require('path');
const { PrismaClient } = require('@prisma/client');

// Ensure .env is loaded before Prisma runs (covers tests, odd require order, nodemon)
const envPath = path.join(__dirname, '..', '..', '.env');
require('dotenv').config({ path: envPath });

// Last-resort default for local dev so Prisma always sees DATABASE_URL at query time
if (!process.env.DATABASE_URL?.trim()) {
  if (process.env.NODE_ENV === 'production') {
    console.error('[prisma] FATAL: DATABASE_URL is not set. Add Backend/.env');
    process.exit(1);
  }
  const fallback =
    'postgresql://postgres:postgres@localhost:5432/followup_db?schema=public';
  console.warn(
    '[prisma] DATABASE_URL was empty; using dev default. Set Backend/.env to your real URL.'
  );
  process.env.DATABASE_URL = fallback;
}

const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
});

module.exports = { prisma };
