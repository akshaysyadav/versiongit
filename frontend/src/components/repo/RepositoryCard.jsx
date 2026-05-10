import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';

const RepositoryCard = ({ repo }) => {
  return (
    <div className="border border-[#30363d] rounded-md p-4 bg-[#0d1117] hover:bg-[#161b22] transition-colors flex flex-col h-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Link to={`/repo/${repo._id}`} className="text-[#58a6ff] font-semibold text-lg hover:underline truncate max-w-[200px] sm:max-w-[300px]">
            {repo.name}
          </Link>
          <span className="text-xs border border-[#30363d] text-[#8b949e] px-2 py-0.5 rounded-full capitalize">
            {repo.visibility}
          </span>
        </div>
      </div>
      
      <p className="text-[#8b949e] text-sm mb-4 flex-1 line-clamp-2">
        {repo.description || "No description provided."}
      </p>
      
      <div className="flex items-center text-xs text-[#8b949e] gap-4 mt-auto">
        {repo.content && repo.content.length > 0 && (
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-[#f1e05a]"></div>
            <span>{repo.content.length} commits</span>
          </div>
        )}
        
        {repo.issues && repo.issues.length > 0 && (
          <div className="flex items-center gap-1 hover:text-[#58a6ff] transition-colors">
            <svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" fill="currentColor">
              <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"></path>
              <path fillRule="evenodd" d="M8 0a8 8 0 100 16A8 8 0 008 0zM1.5 8a6.5 6.5 0 1113 0 6.5 6.5 0 01-13 0z"></path>
            </svg>
            <span>{repo.issues.length}</span>
          </div>
        )}

        <span>
          Updated {repo.content && repo.content.length > 0 
            ? formatDistanceToNow(new Date(repo.content[repo.content.length - 1].createdAt || Date.now()), { addSuffix: true }) 
            : 'recently'}
        </span>
      </div>
    </div>
  );
};

export default RepositoryCard;
