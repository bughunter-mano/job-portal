// Run once to create the first admin account: npm run seed
const bcrypt = require('bcrypt');
const pool = require('./config/db');
require('dotenv').config();

async function seedAdmin() {
  try {
    const name = 'Super Admin';
    const email = 'admin@jobportal.com';
    const plainPassword = 'Admin@123';

    const existing = await pool.query('SELECT id FROM admin WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      console.log('Admin already exists. Skipping.');
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(plainPassword, 10);
    await pool.query('INSERT INTO admin (name, email, password) VALUES ($1, $2, $3)', [name, email, hashedPassword]);

    console.log('✅ Admin created successfully!');
    console.log('   Email:', email);
    console.log('   Password:', plainPassword);
    console.log('   (Change this password after first login in production)');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

seedAdmin();
