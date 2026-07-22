import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import api from '../../services/api';

export default function Applications() {
  const [applications, setApplications] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);

  function loadApplications() {
    setLoading(true);
    api
      .get('/applications', { params: statusFilter ? { status: statusFilter } : {} })
      .then((res) => setApplications(res.data.applications))
      .finally(() => setLoading(false));
  }

  useEffect(() => { loadApplications(); }, [statusFilter]);

  async function updateStatus(id, status) {
    await api.put(`/applications/${id}/status`, { status });
    loadApplications();
  }

  const badgeColor = { Pending: 'bg-yellow-100 text-yellow-700', Accepted: 'bg-green-100 text-green-700', Rejected: 'bg-red-100 text-red-700' };

  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Applications</h1>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="border rounded px-3 py-2">
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Accepted">Accepted</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : (
          <div className="overflow-x-auto border rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="p-3">Applicant</th>
                  <th className="p-3">Job</th>
                  <th className="p-3">Applied On</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id} className="border-t">
                    <td className="p-3">
                      <Link to={`/admin/applications/${app.id}`} className="font-medium text-indigo-600 hover:underline">
                        {app.name}
                      </Link>
                      <p className="text-gray-500 text-xs">{app.email}</p>
                    </td>
                    <td className="p-3">{app.job_title}</td>
                    <td className="p-3">{new Date(app.applied_at).toLocaleDateString()}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${badgeColor[app.status]}`}>{app.status}</span>
                    </td>
                    <td className="p-3 flex gap-2">
                      {app.status !== 'Accepted' && (
                        <button onClick={() => updateStatus(app.id, 'Accepted')} className="text-green-600 hover:underline text-xs">Accept</button>
                      )}
                      {app.status !== 'Rejected' && (
                        <button onClick={() => updateStatus(app.id, 'Rejected')} className="text-red-600 hover:underline text-xs">Reject</button>
                      )}
                    </td>
                  </tr>
                ))}
                {applications.length === 0 && (
                  <tr><td colSpan="5" className="p-6 text-center text-gray-500">No applications yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
