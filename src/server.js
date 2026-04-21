const path = require('path');

// Backend/.env (also loaded from root server.js and src/lib/prisma.js)
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

if (!process.env.DATABASE_URL?.trim() && process.env.NODE_ENV === 'production') {
  console.error('\n[Followup API] DATABASE_URL is not set.');
  console.error('  Set DATABASE_URL in Backend/.env\n');
  process.exit(1);
}

const app = require('./app');

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
