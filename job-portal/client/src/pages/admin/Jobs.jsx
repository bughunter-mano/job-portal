import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import api from '../../services/api';

export default function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  function loadJobs() {
    setLoading(true);
    api.get('/jobs/admin/all').then((res) => setJobs(res.data.jobs)).finally(() => setLoading(false));
  }

  useEffect(() => { loadJobs(); }, []);

  async function handleDelete(id) {
    if (!confirm('Delete this job? This cannot be undone.')) return;
    await api.delete(`/jobs/${id}`);
    loadJobs();
  }

  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">All Jobs</h1>
          <Link to="/admin/jobs/create" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
            + Create Job
          </Link>
        </div>

        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : (
          <div className="overflow-x-auto border rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="p-3">Title</th>
                  <th className="p-3">Company</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id} className="border-t">
                    <td className="p-3 font-medium">{job.title}</td>
                    <td className="p-3">{job.company}</td>
                    <td className="p-3">{job.location}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${job.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                        {job.status}
                      </span>
                    </td>
                    <td className="p-3 flex gap-3">
                      <Link to={`/admin/jobs/edit/${job.id}`} className="text-indigo-600 hover:underline">Edit</Link>
                      <button onClick={() => handleDelete(job.id)} className="text-red-600 hover:underline">Delete</button>
                    </td>
                  </tr>
                ))}
                {jobs.length === 0 && (
                  <tr><td colSpan="5" className="p-6 text-center text-gray-500">No jobs yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
