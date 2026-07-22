const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

// POST /api/admin/login
async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const result = await pool.query('SELECT * FROM admin WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const admin = result.rows[0];
    const match = await bcrypt.compare(password, admin.password);
    if (!match) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: admin.id, email: admin.email }, process.env.JWT_SECRET, {
      expiresIn: '1d'
    });

    res.json({
      success: true,
      message: 'Login successful',
      token,
      admin: { id: admin.id, name: admin.name, email: admin.email }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error during login' });
  }
}

// GET /api/admin/dashboard
async function dashboard(req, res) {
  try {
    const totalJobs = (await pool.query('SELECT COUNT(*) FROM jobs')).rows[0].count;
    const activeJobs = (await pool.query("SELECT COUNT(*) FROM jobs WHERE status='active'")).rows[0].count;
    const totalApplications = (await pool.query('SELECT COUNT(*) FROM applications')).rows[0].count;
    const pending = (await pool.query("SELECT COUNT(*) FROM applications WHERE status='Pending'")).rows[0].count;
    const accepted = (await pool.query("SELECT COUNT(*) FROM applications WHERE status='Accepted'")).rows[0].count;
    const rejected = (await pool.query("SELECT COUNT(*) FROM applications WHERE status='Rejected'")).rows[0].count;

    res.json({
      success: true,
      stats: {
        totalJobs: Number(totalJobs),
        activeJobs: Number(activeJobs),
        totalApplications: Number(totalApplications),
        pending: Number(pending),
        accepted: Number(accepted),
        rejected: Number(rejected)
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error fetching dashboard stats' });
  }
}

module.exports = { login, dashboard };
