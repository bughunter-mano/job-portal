import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../services/api';

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setLoading(true);
    api
      .get('/jobs', { params: { search, location, job_type: jobType, page, limit: 9 } })
      .then((res) => {
        setJobs(res.data.jobs);
        setTotalPages(res.data.pagination.totalPages || 1);
      })
      .finally(() => setLoading(false));
  }, [search, location, jobType, page]);

  function handleFilter(e) {
    e.preventDefault();
    setPage(1);
    setSearchParams({ search });
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Browse Jobs</h1>

      <form onSubmit={handleFilter} className="grid md:grid-cols-4 gap-3 mb-8">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title, company, skills"
          className="border rounded px-3 py-2 md:col-span-2"
        />
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location"
          className="border rounded px-3 py-2"
        />
        <select value={jobType} onChange={(e) => setJobType(e.target.value)} className="border rounded px-3 py-2">
          <option value="">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Contract">Contract</option>
          <option value="Internship">Internship</option>
        </select>
        <button className="bg-indigo-600 text-white rounded px-4 py-2 md:col-span-4 md:w-40">Search</button>
      </form>

      {loading ? (
        <p className="text-gray-500">Loading jobs...</p>
      ) : jobs.length === 0 ? (
        <p className="text-gray-500">No jobs found matching your criteria.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <Link key={job.id} to={`/jobs/${job.id}`} className="border rounded-lg p-5 hover:shadow-md transition">
              <h3 className="font-semibold text-lg">{job.title}</h3>
              <p className="text-indigo-600 text-sm">{job.company}</p>
              <p className="text-gray-500 text-sm mt-2">{job.location} • {job.job_type}</p>
              {job.salary && <p className="text-gray-700 text-sm mt-1">💰 {job.salary}</p>}
            </Link>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`px-3 py-1 rounded border ${p === page ? 'bg-indigo-600 text-white' : ''}`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
