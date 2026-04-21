/**
 * Entry when you run: node server.js  or  nodemon server.js
 * Load .env from this folder (Backend/) before anything else.
 */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

require('./src/server');
