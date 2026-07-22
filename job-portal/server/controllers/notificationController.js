const pool = require('../config/db');

// GET /api/notifications  (admin only)
async function getAllNotifications(req, res) {
  try {
    const result = await pool.query(
      `SELECT n.*, a.name AS applicant_name, a.email AS applicant_email
       FROM notifications n JOIN applications a ON n.application_id = a.id
       ORDER BY n.created_at DESC`
    );
    res.json({ success: true, notifications: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error fetching notifications' });
  }
}

// POST /api/notifications  (admin only - manual notification)
async function createNotification(req, res) {
  try {
    const { application_id, message } = req.body;
    if (!application_id || !message) {
      return res.status(400).json({ success: false, message: 'application_id and message are required' });
    }
    const result = await pool.query(
      'INSERT INTO notifications (application_id, message, status) VALUES ($1, $2, $3) RETURNING id',
      [application_id, message, 'sent']
    );
    res.status(201).json({ success: true, message: 'Notification created', notificationId: result.rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error creating notification' });
  }
}

module.exports = { getAllNotifications, createNotification };
