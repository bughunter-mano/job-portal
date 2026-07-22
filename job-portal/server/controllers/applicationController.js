const pool = require('../config/db');
const { sendApplicationStatusEmail } = require('../utils/emailService');

// POST /api/applications  (public - candidate applies)
async function createApplication(req, res) {
  try {
    const { job_id, name, email, phone, address, education, experience, skills, cover_letter } = req.body;

    if (!job_id || !name || !email || !phone) {
      return res.status(400).json({ success: false, message: 'job_id, name, email, and phone are required' });
    }
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Resume (PDF) is required' });
    }

    const resumePath = `/uploads/resumes/${req.file.filename}`;

    const result = await pool.query(
      `INSERT INTO applications (job_id, name, email, phone, address, education, experience, skills, resume, cover_letter)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING id`,
      [job_id, name, email, phone, address || null, education || null, experience || null, skills || null, resumePath, cover_letter || null]
    );

    res.status(201).json({ success: true, message: 'Application submitted successfully', applicationId: result.rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error submitting application' });
  }
}

// GET /api/applications  (admin only) ?job_id=&status=
async function getAllApplications(req, res) {
  try {
    const { job_id, status } = req.query;
    let where = 'WHERE 1=1';
    const params = [];
    let i = 1;

    if (job_id) {
      where += ` AND a.job_id = $${i}`;
      params.push(job_id);
      i += 1;
    }
    if (status) {
      where += ` AND a.status = $${i}`;
      params.push(status);
      i += 1;
    }

    const result = await pool.query(
      `SELECT a.*, j.title AS job_title, j.company AS job_company
       FROM applications a
       JOIN jobs j ON a.job_id = j.id
       ${where}
       ORDER BY a.applied_at DESC`,
      params
    );

    res.json({ success: true, applications: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error fetching applications' });
  }
}

// GET /api/applications/:id  (admin only)
async function getApplicationById(req, res) {
  try {
    const result = await pool.query(
      `SELECT a.*, j.title AS job_title, j.company AS job_company
       FROM applications a JOIN jobs j ON a.job_id = j.id
       WHERE a.id = $1`,
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }
    res.json({ success: true, application: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error fetching application' });
  }
}

// PUT /api/applications/:id/status  (admin only) body: { status: 'Accepted' | 'Rejected' }
async function updateApplicationStatus(req, res) {
  try {
    const { status } = req.body;
    if (!['Pending', 'Accepted', 'Rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Status must be Pending, Accepted, or Rejected' });
    }

    const result = await pool.query(
      `SELECT a.*, j.title AS job_title FROM applications a JOIN jobs j ON a.job_id = j.id WHERE a.id = $1`,
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }
    const application = result.rows[0];

    await pool.query('UPDATE applications SET status = $1 WHERE id = $2', [status, req.params.id]);

    const message = `Your application for "${application.job_title}" was ${status.toLowerCase()}.`;
    await pool.query(
      'INSERT INTO notifications (application_id, message, status) VALUES ($1, $2, $3)',
      [req.params.id, message, 'sent']
    );

    // Fire-and-forget email (doesn't block the response if email fails)
    sendApplicationStatusEmail(application.email, application.name, application.job_title, status);

    res.json({ success: true, message: `Application ${status.toLowerCase()} successfully` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error updating application status' });
  }
}

module.exports = { createApplication, getAllApplications, getApplicationById, updateApplicationStatus };
