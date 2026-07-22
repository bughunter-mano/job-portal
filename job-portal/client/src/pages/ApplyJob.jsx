import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function ApplyJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(data) {
    setSubmitting(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('job_id', id);
      Object.keys(data).forEach((key) => {
        if (key === 'resume') {
          formData.append('resume', data.resume[0]);
        } else {
          formData.append(key, data[key]);
        }
      });

      await api.post('/applications', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      navigate(`/jobs/${id}`, { state: { applied: true } });
      alert('Application submitted successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = 'w-full border rounded px-3 py-2 mt-1';
  const errorClass = 'text-red-500 text-xs mt-1';

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Apply for this Job</h1>
      {error && <p className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm">{error}</p>}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="text-sm font-medium">Full Name *</label>
          <input className={inputClass} {...register('name', { required: 'Name is required' })} />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>

        <div>
          <label className="text-sm font-medium">Email *</label>
          <input
            type="email"
            className={inputClass}
            {...register('email', { required: 'Email is required' })}
          />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>

        <div>
          <label className="text-sm font-medium">Phone *</label>
          <input className={inputClass} {...register('phone', { required: 'Phone is required' })} />
          {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
        </div>

        <div>
          <label className="text-sm font-medium">Address</label>
          <input className={inputClass} {...register('address')} />
        </div>

        <div>
          <label className="text-sm font-medium">Education</label>
          <input className={inputClass} placeholder="e.g. BS Computer Science" {...register('education')} />
        </div>

        <div>
          <label className="text-sm font-medium">Experience</label>
          <input className={inputClass} placeholder="e.g. 2 years" {...register('experience')} />
        </div>

        <div>
          <label className="text-sm font-medium">Skills</label>
          <input className={inputClass} placeholder="e.g. React, Node.js, SQL" {...register('skills')} />
        </div>

        <div>
          <label className="text-sm font-medium">Resume (PDF only) *</label>
          <input
            type="file"
            accept="application/pdf"
            className={inputClass}
            {...register('resume', { required: 'Resume is required' })}
          />
          {errors.resume && <p className={errorClass}>{errors.resume.message}</p>}
        </div>

        <div>
          <label className="text-sm font-medium">Cover Letter (Optional)</label>
          <textarea rows="4" className={inputClass} {...register('cover_letter')} />
        </div>

        <button
          disabled={submitting}
          className="bg-indigo-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
        >
          {submitting ? 'Submitting...' : 'Submit Application'}
        </button>
      </form>
    </div>
  );
}
