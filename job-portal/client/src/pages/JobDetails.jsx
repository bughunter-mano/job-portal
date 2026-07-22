import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/jobs/${id}`).then((res) => setJob(res.data.job)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="max-w-3xl mx-auto px-4 py-10 text-gray-500">Loading...</p>;
  if (!job) return <p className="max-w-3xl mx-auto px-4 py-10 text-gray-500">Job not found.</p>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="border rounded-lg p-8">
        <h1 className="text-2xl font-bold">{job.title}</h1>
        <p className="text-indigo-600 font-medium mt-1">{job.company}</p>
        <div className="flex flex-wrap gap-4 text-sm text-gray-500 mt-3">
          <span>📍 {job.location}</span>
          <span>🕒 {job.job_type}</span>
          {job.salary && <span>💰 {job.salary}</span>}
          {job.deadline && <span>📅 Apply before {new Date(job.deadline).toLocaleDateString()}</span>}
        </div>

        <div className="mt-6">
          <h2 className="font-semibold mb-2">Job Description</h2>
          <p className="text-gray-700 whitespace-pre-line">{job.description}</p>
        </div>

        {job.requirements && (
          <div className="mt-6">
            <h2 className="font-semibold mb-2">Requirements</h2>
            <p className="text-gray-700 whitespace-pre-line">{job.requirements}</p>
          </div>
        )}

        {job.skills && (
          <div className="mt-6">
            <h2 className="font-semibold mb-2">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {job.skills.split(',').map((s) => (
                <span key={s} className="bg-indigo-50 text-indigo-700 text-xs px-3 py-1 rounded-full">
                  {s.trim()}
                </span>
              ))}
            </div>
          </div>
        )}

        <Link
          to={`/apply/${job.id}`}
          className="inline-block mt-8 bg-indigo-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-indigo-700"
        >
          Apply Now
        </Link>
      </div>
    </div>
  );
}
