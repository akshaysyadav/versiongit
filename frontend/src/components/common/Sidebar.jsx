import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/authContext';
import { FiHome, FiUser, FiSettings, FiStar } from 'react-icons/fi';
import { RiGitRepositoryLine } from 'react-icons/ri';

const Sidebar = () => {
  const { currentUser } = useAuth();
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <FiHome className="w-5 h-5" /> },
    { name: 'Repositories', path: currentUser ? `/profile/${currentUser._id}` : '/login', icon: <RiGitRepositoryLine className="w-5 h-5" /> },
    { name: 'Explore', path: '/explore', icon: <FiStar className="w-5 h-5" /> },
    { name: 'Settings', path: '/settings', icon: <FiSettings className="w-5 h-5" /> },
  ];

  return (
    <aside className="w-64 flex-shrink-0 hidden md:block">
      <div className="sticky top-24">
        {currentUser && (
          <div className="flex items-center gap-3 mb-6 px-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#58a6ff] to-[#1f6feb] rounded-full flex items-center justify-center text-white font-bold text-lg">
              {currentUser.username?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="font-semibold text-[#c9d1d9]">{currentUser.username}</h2>
              <p className="text-xs text-[#8b949e]">Personal account</p>
            </div>
          </div>
        )}

        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.name === 'Repositories' && location.pathname.includes('/profile/'));
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium
                  ${isActive 
                    ? 'bg-[#1f6feb] bg-opacity-10 text-[#58a6ff]' 
                    : 'text-[#c9d1d9] hover:bg-[#161b22]'
                  }
                `}
              >
                <span className={isActive ? 'text-[#58a6ff]' : 'text-[#8b949e]'}>
                  {item.icon}
                </span>
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
