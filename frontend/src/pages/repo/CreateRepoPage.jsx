import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createRepo } from '../../services/repoService';
import { useAuth } from '../../context/authContext';
import { toast } from 'react-hot-toast';

const CreateRepoPage = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [visibility, setVisibility] = useState('public');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) {
      toast.error('Repository name is required');
      return;
    }

    setLoading(true);
    try {
      const result = await createRepo({
        name,
        description,
        visibility,
        content: [{ message: 'Initial commit', createdAt: new Date() }]
      });
      toast.success('Repository created successfully!');
      navigate(`/repo/${result.repositoryID}`);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to create repository');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 py-8">
      <div className="border-b border-[#30363d] pb-6 mb-6">
        <h1 className="text-2xl font-normal text-[#c9d1d9] mb-1">Create a new repository</h1>
        <p className="text-sm text-[#8b949e]">
          A repository contains all project files, including the revision history.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label className="block text-[#c9d1d9] font-medium text-sm mb-2" htmlFor="repo-name">
            Repository name *
          </label>
          <div className="flex items-center gap-2">
            <span className="text-[#c9d1d9] font-semibold">{currentUser?.username}</span>
            <span className="text-[#8b949e] text-xl">/</span>
            <input
              id="repo-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-1.5 text-sm text-[#c9d1d9] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] w-full max-w-xs"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-[#c9d1d9] font-medium text-sm mb-2" htmlFor="repo-desc">
            Description <span className="text-[#8b949e] font-normal">(optional)</span>
          </label>
          <input
            id="repo-desc"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-1.5 text-sm text-[#c9d1d9] focus:outline-none focus:border-[#58a6ff] focus:ring-1 focus:ring-[#58a6ff] w-full"
          />
        </div>

        <div className="border-t border-b border-[#30363d] py-4 mb-6 space-y-4">
          <div className="flex items-start gap-2">
            <input 
              type="radio" 
              id="public" 
              name="visibility" 
              value="public" 
              checked={visibility === 'public'}
              onChange={() => setVisibility('public')}
              className="mt-1 w-4 h-4 text-[#58a6ff] bg-[#0d1117] border-[#30363d] focus:ring-[#58a6ff]"
            />
            <div>
              <label htmlFor="public" className="text-[#c9d1d9] font-medium block">Public</label>
              <p className="text-[#8b949e] text-sm">Anyone on the internet can see this repository. You choose who can commit.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-2">
            <input 
              type="radio" 
              id="private" 
              name="visibility" 
              value="private" 
              checked={visibility === 'private'}
              onChange={() => setVisibility('private')}
              className="mt-1 w-4 h-4 text-[#58a6ff] bg-[#0d1117] border-[#30363d] focus:ring-[#58a6ff]"
            />
            <div>
              <label htmlFor="private" className="text-[#c9d1d9] font-medium block">Private</label>
              <p className="text-[#8b949e] text-sm">You choose who can see and commit to this repository.</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#30363d]">
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-[#238636] text-white text-sm font-medium rounded-md hover:bg-[#2ea043] disabled:opacity-50 transition-colors"
          >
            {loading ? 'Creating...' : 'Create repository'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateRepoPage;
