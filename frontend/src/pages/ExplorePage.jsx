import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAllRepos, searchRepos } from '../services/repoService';
import RepositoryCard from '../components/repo/RepositoryCard';
import Loader from '../components/common/Loader';

const ExplorePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  const [query, setQuery] = useState(initialQuery);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchRepos = useCallback(async (searchQuery) => {
    try {
      setLoading(true);
      setError('');
      let data;
      if (searchQuery.trim()) {
        data = await searchRepos(searchQuery);
      } else {
        data = await getAllRepos();
      }
      
      const publicRepos = (data || []).filter(repo => repo.visibility === 'public');
      setRepos(publicRepos);
    } catch (err) {
      console.error("Failed to fetch repos", err);
      setError('Failed to fetch repositories. Please try again.');
      setRepos([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRepos(initialQuery);
  }, [initialQuery, fetchRepos]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams(query ? { q: query } : {});
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="border-b border-[#30363d] pb-6 mb-6">
        <h1 className="text-3xl font-semibold text-[#c9d1d9] mb-4">Explore</h1>
        
        <form onSubmit={handleSearch} className="max-w-2xl">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search repositories..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-1.5 text-sm text-[#c9d1d9] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff]"
            />
            <button 
              type="submit"
              className="px-4 py-1.5 bg-[#21262d] border border-[#30363d] rounded-md text-sm font-medium text-[#c9d1d9] hover:bg-[#30363d] transition-colors"
            >
              Search
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="text-center py-12 text-[#da3633]">{error}</div>
      ) : repos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repos.map(repo => (
            <RepositoryCard key={repo._id} repo={repo} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border border-[#30363d] rounded-md bg-[#0d1117]">
          <h3 className="text-lg font-semibold text-[#c9d1d9] mb-2">No repositories found</h3>
          <p className="text-[#8b949e]">We couldn't find any public repositories matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default ExplorePage;
