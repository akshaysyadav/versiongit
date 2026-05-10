import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getUserProfile } from '../../services/userService';
import { useAuth } from '../../context/authContext';
import RepositoryCard from '../../components/repo/RepositoryCard';
import Loader from '../../components/common/Loader';
import HeatMap from '@uiw/react-heat-map';
import { FiUsers, FiStar, FiMapPin, FiLink, FiMail } from 'react-icons/fi';

const ProfilePage = () => {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isOwnProfile = currentUser && currentUser._id === id;

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const data = await getUserProfile(id);
        setProfile(data);
        setError('');
      } catch (err) {
        console.error("Failed to fetch profile", err);
        setError('User not found');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <div className="text-center py-12 text-[#da3633]">{error}</div>;
  if (!profile) return null;

  const repos = profile.repositories || [];
  const today = new Date();
  const heatmapData = [
    { date: `${today.getFullYear()}/${today.getMonth() + 1}/${today.getDate()}`, count: repos.length },
    { date: `${today.getFullYear()}/${today.getMonth() + 1}/${today.getDate() - 2}`, count: 2 },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-8 max-w-[1280px] mx-auto px-4 md:px-8 py-6">
      {/* Sidebar Profile Card */}
      <div className="w-full md:w-1/4 flex-shrink-0">
        <div className="flex flex-col">
          <div className="w-64 h-64 mx-auto md:w-full md:h-auto md:aspect-square bg-gradient-to-br from-[#58a6ff] to-[#1f6feb] rounded-full flex items-center justify-center text-white text-8xl font-bold border border-[#30363d] shadow-sm overflow-hidden mb-4">
            {profile.username?.charAt(0).toUpperCase()}
          </div>
          
          <h1 className="text-2xl font-bold text-[#c9d1d9] leading-tight">{profile.username}</h1>
          <p className="text-xl text-[#8b949e] font-light mb-4">{profile.username}</p>
          
          {isOwnProfile && (
            <button className="w-full bg-[#21262d] border border-[#30363d] text-[#c9d1d9] rounded-md py-1.5 text-sm font-medium hover:bg-[#30363d] hover:border-[#8b949e] transition-colors mb-4">
              Edit profile
            </button>
          )}
          
          <div className="flex items-center gap-1 text-sm text-[#8b949e] mb-4">
            <FiUsers className="mr-1" />
            <span className="font-semibold text-[#c9d1d9] hover:text-[#58a6ff] cursor-pointer">
              {profile.followers?.length || 0}
            </span> followers
            <span>·</span>
            <span className="font-semibold text-[#c9d1d9] hover:text-[#58a6ff] cursor-pointer">
              {profile.following?.length || 0}
            </span> following
          </div>
          
          <div className="flex flex-col gap-2 text-sm text-[#c9d1d9]">
            {profile.email && (
              <div className="flex items-center gap-2">
                <FiMail className="text-[#8b949e]" />
                <a href={`mailto:${profile.email}`} className="hover:text-[#58a6ff] hover:underline">
                  {profile.email}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">
        {/* Tabs */}
        <div className="flex border-b border-[#30363d] mb-6 overflow-x-auto">
          <button className="px-4 py-2 border-b-2 border-[#f78166] text-[#c9d1d9] font-medium flex items-center gap-2 text-sm whitespace-nowrap">
            <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" fill="currentColor">
              <path fillRule="evenodd" d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z"></path>
            </svg>
            Repositories
            <span className="bg-[#30363d] text-[#c9d1d9] text-xs py-0.5 px-2 rounded-full ml-1">
              {repos.length}
            </span>
          </button>
        </div>
        
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-normal text-[#c9d1d9]">Popular repositories</h2>
          </div>
          
          {repos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {repos.map(repo => (
                <RepositoryCard key={repo._id} repo={repo} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 border border-[#30363d] rounded-md bg-[#0d1117]">
              <p className="text-[#8b949e]">{profile.username} doesn't have any public repositories yet.</p>
            </div>
          )}
        </div>

        <div className="mb-4">
          <h2 className="text-base font-normal text-[#c9d1d9] mb-4">
            {profile.username}'s GitHub activity
          </h2>
          <div className="border border-[#30363d] rounded-md p-4 bg-[#0d1117] overflow-x-auto">
            <HeatMap
              value={heatmapData}
              width={800}
              startDate={new Date(new Date().setFullYear(new Date().getFullYear() - 1))}
              endDate={new Date()}
              rectSize={14}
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
      </div>
    </div>
  );
};

export default ProfilePage;
