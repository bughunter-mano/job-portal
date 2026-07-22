import { useState } from 'react';

export default function JobForm({ initialData = {}, onSubmit, submitting }) {
  const [form, setForm] = useState({
    title: initialData.title || '',
    company: initialData.company || '',
    location: initialData.location || '',
    salary: initialData.salary || '',
    job_type: initialData.job_type || 'Full-time',
    description: initialData.description || '',
    requirements: initialData.requirements || '',
    skills: initialData.skills || '',
    deadline: initialData.deadline ? initialData.deadline.slice(0, 10) : '',
    status: initialData.status || 'active'
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);
  }

  const inputClass = 'w-full border rounded px-3 py-2 mt-1';

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Job Title *</label>
          <input name="title" value={form.title} onChange={handleChange} required className={inputClass} />
        </div>
        <div>
          <label className="text-sm font-medium">Company *</label>
          <input name="company" value={form.company} onChange={handleChange} required className={inputClass} />
        </div>
        <div>
          <label className="text-sm font-medium">Location *</label>
          <input name="location" value={form.location} onChange={handleChange} required className={inputClass} />
        </div>
        <div>
          <label className="text-sm font-medium">Salary</label>
          <input name="salary" value={form.salary} onChange={handleChange} placeholder="e.g. $50,000 - $70,000" className={inputClass} />
        </div>
        <div>
          <label className="text-sm font-medium">Job Type</label>
          <select name="job_type" value={form.job_type} onChange={handleChange} className={inputClass}>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
            <option>Internship</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Application Deadline</label>
          <input type="date" name="deadline" value={form.deadline} onChange={handleChange} className={inputClass} />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium">Description *</label>
        <textarea name="description" value={form.description} onChange={handleChange} required rows="5" className={inputClass} />
      </div>

      <div>
        <label className="text-sm font-medium">Requirements</label>
        <textarea name="requirements" value={form.requirements} onChange={handleChange} rows="3" className={inputClass} />
      </div>

      <div>
        <label className="text-sm font-medium">Skills (comma separated)</label>
        <input name="skills" value={form.skills} onChange={handleChange} placeholder="React, Node.js, SQL" className={inputClass} />
      </div>

      <div>
        <label className="text-sm font-medium">Status</label>
        <select name="status" value={form.status} onChange={handleChange} className={inputClass}>
          <option value="active">Active</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      <button
        disabled={submitting}
        className="bg-indigo-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
      >
        {submitting ? 'Saving...' : 'Save Job'}
      </button>
    </form>
  );
}
