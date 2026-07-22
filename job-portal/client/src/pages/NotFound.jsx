import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center">
      <h1 className="text-6xl font-bold text-indigo-600">404</h1>
      <p className="text-gray-600 mt-4 mb-6">Page not found.</p>
      <Link to="/" className="text-indigo-600 hover:underline">Go back home</Link>
    </div>
  );
}
