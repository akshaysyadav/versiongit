import { useState, useEffect } from 'react';
import { useAuth } from '../context/authContext';
import { getUserRepos } from '../services/repoService';
import RepositoryCard from '../components/repo/RepositoryCard';
import Sidebar from '../components/common/Sidebar';
import Loader from '../components/common/Loader';
import HeatMap from '@uiw/react-heat-map';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const { currentUser } = useAuth();
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        if (currentUser && currentUser._id) {
          const data = await getUserRepos(currentUser._id);
          setRepos(data.repos || []);
        }
      } catch (error) {
        console.error("Failed to fetch repos", error);
          setRepos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, [currentUser]);

  if (loading) return <Loader />;

  const today = new Date();
  const heatmapData = [
    { date: `${today.getFullYear()}/${today.getMonth() + 1}/${today.getDate()}`, count: repos.length },
    { date: `${today.getFullYear()}/${today.getMonth() + 1}/${today.getDate() - 1}`, count: 2 },
    { date: `${today.getFullYear()}/${today.getMonth() + 1}/${today.getDate() - 2}`, count: 5 },
  ];

  return (
    <div className="flex gap-8">
      <Sidebar />
      
      <div className="flex-1 min-w-0">
        <div className="mb-8 border border-[#30363d] rounded-md p-4 bg-[#0d1117]">
          <h2 className="text-lg font-semibold text-[#c9d1d9] mb-4">Your Contributions</h2>
          <div className="overflow-x-auto pb-2">
            <HeatMap
              value={heatmapData}
              width={700}
              startDate={new Date(new Date().setFullYear(new Date().getFullYear() - 1))}
              endDate={new Date()}
              rectSize={12}
              space={3}
              rectProps={{
                rx: 2.5,
              }}
              panelColors={{
                0: '#161b22',
                2: '#0e4429',
                4: '#006d32',
                10: '#26a641',
                20: '#39d353',
              }}
              style={{ color: '#8b949e' }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-[#c9d1d9]">Your Repositories</h2>
          <Link 
            to="/create" 
            className="px-3 py-1 bg-[#238636] text-white text-sm font-medium rounded-md hover:bg-[#2ea043] transition-colors"
          >
            New
          </Link>
        </div>

        {repos.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {repos.map(repo => (
              <RepositoryCard key={repo._id} repo={repo} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border border-[#30363d] rounded-md bg-[#0d1117]">
            <h3 className="text-lg font-semibold text-[#c9d1d9] mb-2">No repositories yet</h3>
            <p className="text-[#8b949e] mb-4">Get started by creating a new repository.</p>
            <Link 
              to="/create" 
              className="px-4 py-2 bg-[#238636] text-white text-sm font-medium rounded-md hover:bg-[#2ea043] transition-colors"
            >
              Create Repository
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
