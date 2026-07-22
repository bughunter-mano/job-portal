import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function AdminSidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/admin/login');
  }

  return (
    <aside className="w-56 bg-gray-900 text-gray-200 min-h-screen p-4">
      <h2 className="text-lg font-bold text-white mb-8">Admin Panel</h2>
      <nav className="flex flex-col gap-2 text-sm">
        <Link to="/admin/dashboard" className="hover:bg-gray-800 rounded px-3 py-2">Dashboard</Link>
        <Link to="/admin/jobs" className="hover:bg-gray-800 rounded px-3 py-2">Jobs</Link>
        <Link to="/admin/jobs/create" className="hover:bg-gray-800 rounded px-3 py-2">Create Job</Link>
        <Link to="/admin/applications" className="hover:bg-gray-800 rounded px-3 py-2">Applications</Link>
        <button onClick={handleLogout} className="text-left hover:bg-red-800 rounded px-3 py-2 mt-6 text-red-300">
          Logout
        </button>
      </nav>
    </aside>
  );
}
