const { Pool } = require('pg');
require('dotenv').config();

// Supabase gives you a "Connection string" (Project Settings -> Database -> Connection string -> URI).
// Paste it into .env as DATABASE_URL.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false } // required for Supabase
});

module.exports = pool;
