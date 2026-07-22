const pool = require('../config/db');

// GET /api/jobs?search=&location=&job_type=&page=&limit=
async function getAllJobs(req, res) {
  try {
    const { search = '', location = '', job_type = '', page = 1, limit = 10 } = req.query;
    const offset = (Number(page) - 1) * Number(limit);

    let where = "WHERE status = 'active'";
    const params = [];
    let i = 1;

    if (search) {
      where += ` AND (title ILIKE $${i} OR company ILIKE $${i + 1} OR skills ILIKE $${i + 2})`;
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
      i += 3;
    }
    if (location) {
      where += ` AND location ILIKE $${i}`;
      params.push(`%${location}%`);
      i += 1;
    }
    if (job_type) {
      where += ` AND job_type = $${i}`;
      params.push(job_type);
      i += 1;
    }

    const jobsResult = await pool.query(
      `SELECT * FROM jobs ${where} ORDER BY created_at DESC LIMIT $${i} OFFSET $${i + 1}`,
      [...params, Number(limit), offset]
    );

    const countResult = await pool.query(`SELECT COUNT(*) FROM jobs ${where}`, params);
    const total = Number(countResult.rows[0].count);

    res.json({
      success: true,
      jobs: jobsResult.rows,
      pagination: { total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error fetching jobs' });
  }
}

// GET /api/jobs/:id
async function getJobById(req, res) {
  try {
    const result = await pool.query('SELECT * FROM jobs WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }
    res.json({ success: true, job: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error fetching job' });
  }
}

// POST /api/jobs  (admin only)
async function createJob(req, res) {
  try {
    const { title, company, location, salary, job_type, description, requirements, skills, deadline } = req.body;

    if (!title || !company || !location || !description) {
      return res.status(400).json({ success: false, message: 'Title, company, location, and description are required' });
    }

    const result = await pool.query(
      `INSERT INTO jobs (title, company, location, salary, job_type, description, requirements, skills, deadline)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id`,
      [title, company, location, salary || null, job_type || 'Full-time', description, requirements || null, skills || null, deadline || null]
    );

    res.status(201).json({ success: true, message: 'Job created successfully', jobId: result.rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error creating job' });
  }
}

// PUT /api/jobs/:id  (admin only)
async function updateJob(req, res) {
  try {
    const { title, company, location, salary, job_type, description, requirements, skills, deadline, status } = req.body;

    const existing = await pool.query('SELECT * FROM jobs WHERE id = $1', [req.params.id]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }
    const job = existing.rows[0];

    await pool.query(
      `UPDATE jobs SET title=$1, company=$2, location=$3, salary=$4, job_type=$5, description=$6, requirements=$7, skills=$8, deadline=$9, status=$10
       WHERE id=$11`,
      [
        title ?? job.title,
        company ?? job.company,
        location ?? job.location,
        salary ?? job.salary,
        job_type ?? job.job_type,
        description ?? job.description,
        requirements ?? job.requirements,
        skills ?? job.skills,
        deadline ?? job.deadline,
        status ?? job.status,
        req.params.id
      ]
    );

    res.json({ success: true, message: 'Job updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error updating job' });
  }
}

// DELETE /api/jobs/:id  (admin only)
async function deleteJob(req, res) {
  try {
    const result = await pool.query('DELETE FROM jobs WHERE id = $1', [req.params.id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }
    res.json({ success: true, message: 'Job deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error deleting job' });
  }
}

// GET /api/jobs/admin/all  (admin only - includes closed jobs)
async function getAllJobsAdmin(req, res) {
  try {
    const result = await pool.query('SELECT * FROM jobs ORDER BY created_at DESC');
    res.json({ success: true, jobs: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error fetching jobs' });
  }
}

module.exports = { getAllJobs, getJobById, createJob, updateJob, deleteJob, getAllJobsAdmin };
