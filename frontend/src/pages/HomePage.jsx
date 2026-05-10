import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllRepos } from '../services/repoService';
import RepositoryCard from '../components/repo/RepositoryCard';
import Loader from '../components/common/Loader';
import { useAuth } from '../context/authContext';
import { Navigate } from 'react-router-dom';

const HomePage = () => {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const data = await getAllRepos();
        setRepos(data || []);
      } catch (error) {
        console.error("Failed to fetch recent repos", error);
        setRepos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  if (authLoading) return <Loader />;
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  if (loading) return <Loader />;

  const publicRepos = repos.filter(repo => repo.visibility === 'public').slice(0, 6);

  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Section */}
      <section className="text-center py-16 md:py-24 px-4 bg-gradient-to-b from-[#0d1117] to-[#161b22] border-b border-[#30363d] -mx-4 sm:mx-0 sm:rounded-lg">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
          Where the world <br /> builds software
        </h1>
        <p className="text-xl text-[#8b949e] max-w-2xl mx-auto mb-8">
          Millions of developers and companies build, ship, and maintain their software on GitHub Clone—the largest and most advanced development platform in the world.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            to="/signup" 
            className="w-full sm:w-auto px-8 py-3 bg-white text-black font-semibold rounded-md hover:bg-gray-200 transition-colors"
          >
            Sign up for GitHub Clone
          </Link>
          <Link 
            to="/explore" 
            className="w-full sm:w-auto px-8 py-3 bg-transparent border border-[#30363d] text-white font-semibold rounded-md hover:border-[#8b949e] transition-colors"
          >
            Explore Repositories
          </Link>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Recent Public Repositories</h2>
          <Link to="/explore" className="text-[#58a6ff] hover:underline text-sm font-medium">View all</Link>
        </div>
        
        {publicRepos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publicRepos.map(repo => (
              <RepositoryCard key={repo._id} repo={repo} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border border-[#30363d] rounded-md bg-[#161b22]">
            <p className="text-[#8b949e]">No public repositories found.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
