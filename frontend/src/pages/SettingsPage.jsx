import { useState, useEffect } from 'react';
import { useAuth } from '../context/authContext';
import { updateUserProfile } from '../services/userService';
import { toast } from 'react-hot-toast';

const SettingsPage = () => {
  const { currentUser, setCurrentUser } = useAuth();
  
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setUsername(currentUser.username || '');
      setEmail(currentUser.email || '');
    }
  }, [currentUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const result = await updateUserProfile(currentUser._id, { username, email });
      toast.success('Profile updated successfully');
      setCurrentUser(result.user || { ...currentUser, username, email });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      <div className="w-full md:w-1/4">
        <nav className="flex flex-col gap-1">
          <a href="#" className="px-3 py-2 text-sm font-medium rounded-md bg-[#161b22] text-[#c9d1d9] border-l-4 border-[#f78166]">
            Public profile
          </a>
          <a href="#" className="px-3 py-2 text-sm font-medium rounded-md text-[#8b949e] hover:bg-[#161b22] hover:text-[#c9d1d9]">
            Account
          </a>
          <a href="#" className="px-3 py-2 text-sm font-medium rounded-md text-[#8b949e] hover:bg-[#161b22] hover:text-[#c9d1d9]">
            Appearance
          </a>
        </nav>
      </div>

      <div className="flex-1">
        <div className="border-b border-[#30363d] pb-4 mb-6">
          <h2 className="text-2xl font-normal text-[#c9d1d9]">Public profile</h2>
        </div>

        <form onSubmit={handleSubmit} className="max-w-xl">
          <div className="mb-6">
            <label className="block text-[#c9d1d9] font-medium text-sm mb-2" htmlFor="username">
              Name
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-1.5 text-sm text-[#c9d1d9] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] w-full"
            />
          </div>

          <div className="mb-6">
            <label className="block text-[#c9d1d9] font-medium text-sm mb-2" htmlFor="email">
              Public email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-1.5 text-sm text-[#c9d1d9] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] w-full"
            />
            <p className="mt-1 text-xs text-[#8b949e]">
              You can manage verified email addresses in your email settings.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-[#238636] text-white text-sm font-medium rounded-md hover:bg-[#2ea043] disabled:opacity-50 transition-colors"
          >
            {loading ? 'Saving...' : 'Update profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SettingsPage;
