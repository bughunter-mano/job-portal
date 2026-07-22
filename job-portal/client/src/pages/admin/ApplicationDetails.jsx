import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import api from '../../services/api';

export default function ApplicationDetails() {
  const { id } = useParams();
  const [app, setApp] = useState(null);
  const navigate = useNavigate();

  function load() {
    api.get(`/applications/${id}`).then((res) => setApp(res.data.application));
  }

  useEffect(() => { load(); }, [id]);

  async function updateStatus(status) {
    await api.put(`/applications/${id}/status`, { status });
    load();
  }

  if (!app) {
    return (
      <div className="flex">
        <AdminSidebar />
        <main className="flex-1 p-8">Loading...</main>
      </div>
    );
  }

  const apiBase = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace('/api', '');

  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 p-8 max-w-2xl">
        <button onClick={() => navigate(-1)} className="text-indigo-600 text-sm mb-4">← Back</button>
        <h1 className="text-2xl font-bold mb-1">{app.name}</h1>
        <p className="text-gray-500 mb-6">Applied for {app.job_title} at {app.job_company}</p>

        <div className="border rounded-lg p-6 space-y-3 text-sm">
          <p><span className="font-medium">Email:</span> {app.email}</p>
          <p><span className="font-medium">Phone:</span> {app.phone}</p>
          {app.address && <p><span className="font-medium">Address:</span> {app.address}</p>}
          {app.education && <p><span className="font-medium">Education:</span> {app.education}</p>}
          {app.experience && <p><span className="font-medium">Experience:</span> {app.experience}</p>}
          {app.skills && <p><span className="font-medium">Skills:</span> {app.skills}</p>}
          {app.cover_letter && (
            <div>
              <p className="font-medium mb-1">Cover Letter:</p>
              <p className="text-gray-700 whitespace-pre-line">{app.cover_letter}</p>
            </div>
          )}
          <p>
            <span className="font-medium">Resume:</span>{' '}
            <a href={`${apiBase}${app.resume}`} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">
              View PDF
            </a>
          </p>
          <p><span className="font-medium">Status:</span> {app.status}</p>
        </div>

        <div className="flex gap-3 mt-6">
          {app.status !== 'Accepted' && (
            <button onClick={() => updateStatus('Accepted')} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Accept
            </button>
          )}
          {app.status !== 'Rejected' && (
            <button onClick={() => updateStatus('Rejected')} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
              Reject
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
