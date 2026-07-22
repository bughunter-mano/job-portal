import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Home() {
  const [latestJobs, setLatestJobs] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/jobs?limit=6').then((res) => setLatestJobs(res.data.jobs)).catch(() => {});
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    navigate(`/jobs?search=${encodeURIComponent(search)}`);
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-indigo-600 text-white py-20 px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">Find Your Dream Job Today</h1>
        <p className="text-indigo-100 mb-8">Browse thousands of job listings from top companies</p>
        <form onSubmit={handleSearch} className="max-w-xl mx-auto flex gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jobs, skills, or companies..."
            className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none"
          />
          <button className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-lg hover:bg-indigo-50">
            Search
          </button>
        </form>
      </section>

      {/* Latest Jobs */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold mb-6">Latest Jobs</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {latestJobs.length === 0 && <p className="text-gray-500">No jobs posted yet.</p>}
          {latestJobs.map((job) => (
            <Link
              key={job.id}
              to={`/jobs/${job.id}`}
              className="border rounded-lg p-5 hover:shadow-md transition"
            >
              <h3 className="font-semibold text-lg text-gray-900">{job.title}</h3>
              <p className="text-indigo-600 text-sm">{job.company}</p>
              <p className="text-gray-500 text-sm mt-2">{job.location} • {job.job_type}</p>
              {job.salary && <p className="text-gray-700 text-sm mt-1">💰 {job.salary}</p>}
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/jobs" className="text-indigo-600 font-medium hover:underline">View all jobs →</Link>
        </div>
      </section>

      {/* About */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">About Us</h2>
          <p className="text-gray-600">
            JobPortal connects talented candidates with great companies. Whether you're hiring
            or job hunting, we make the process fast, simple, and effective.
          </p>
        </div>
      </section>
    </div>
  );
}
