import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="text-xl font-bold text-indigo-600">JobPortal</Link>
        <div className="flex gap-6 text-sm font-medium text-gray-700">
          <Link to="/" className="hover:text-indigo-600">Home</Link>
          <Link to="/jobs" className="hover:text-indigo-600">Jobs</Link>
          <Link to="/about" className="hover:text-indigo-600">About</Link>
          <Link to="/contact" className="hover:text-indigo-600">Contact</Link>
          <Link to="/admin/login" className="text-indigo-600 hover:underline">Admin</Link>
        </div>
      </div>
    </nav>
  );
}
