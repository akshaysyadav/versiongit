import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../context/authContext';

const Navbar = () => {
  const { currentUser, logoutContext } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?q=${searchQuery}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logoutContext();
    navigate('/login');
  };

  return (
    <nav className="bg-[#161b22] text-[#c9d1d9] px-4 py-3 flex items-center justify-between border-b border-[#30363d] sticky top-0 z-50">
      <div className="flex items-center gap-4 flex-1">
        <Link to="/" className="text-white hover:text-gray-300 transition-colors">
          <svg height="32" aria-hidden="true" viewBox="0 0 16 16" version="1.1" width="32" data-view-component="true" fill="currentColor">
            <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.46-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"></path>
          </svg>
        </Link>
        
        {currentUser && (
          <form onSubmit={handleSearch} className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <input
                type="text"
                placeholder="Search or jump to..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0d1117] border border-[#30363d] rounded-md py-1 px-3 pl-8 text-sm focus:outline-none focus:ring-2 focus:ring-[#58a6ff] focus:border-transparent"
              />
              <svg className="absolute left-2.5 top-2 text-[#8b949e]" width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                <path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z"></path>
              </svg>
            </div>
          </form>
        )}
      </div>

      {currentUser ? (
        <div className="flex items-center gap-4">
          <Link to="/explore" className="text-sm font-semibold hover:text-white hidden md:block">Explore</Link>
          <button className="text-[#8b949e] hover:text-white transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 16a2 2 0 0 0 1.985-1.75c.017-.137-.097-.25-.235-.25h-3.5c-.138 0-.252.113-.235.25A2 2 0 0 0 8 16ZM3 5a5 5 0 0 1 10 0v2.947c0 .05.015.098.042.139l1.703 2.555A1.519 1.519 0 0 1 13.482 13H2.518a1.516 1.516 0 0 1-1.263-2.36l1.703-2.554A.255.255 0 0 0 3 7.947Zm5-3.5A3.5 3.5 0 0 0 4.5 5v2.947c0 .346-.102.683-.294.97l-1.703 2.556a.019.019 0 0 0-.003.01.015.015 0 0 0 .005.011.016.016 0 0 0 .011.006h10.968a.016.016 0 0 0 .011-.006.015.015 0 0 0 .005-.011.019.019 0 0 0-.003-.01l-1.703-2.554a1.745 1.745 0 0 1-.294-.97V5A3.5 3.5 0 0 0 8 1.5Z"></path>
            </svg>
          </button>
          
          <div className="relative">
            <button 
              className="flex items-center gap-1 hover:text-white transition-colors"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <div className="w-6 h-6 bg-gradient-to-br from-[#58a6ff] to-[#1f6feb] rounded-full flex items-center justify-center text-white text-xs font-bold">
                {currentUser?.username?.charAt(0).toUpperCase()}
              </div>
              <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z"></path>
              </svg>
            </button>
            
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-[#161b22] border border-[#30363d] rounded-md shadow-lg py-1 z-50">
                <div className="px-4 py-2 border-b border-[#30363d]">
                  <p className="text-xs text-[#8b949e]">Signed in as</p>
                  <p className="text-sm font-bold truncate">{currentUser.username}</p>
                </div>
                <Link to={`/profile/${currentUser._id}`} className="block px-4 py-2 text-sm hover:bg-[#0366d6] hover:text-white" onClick={() => setDropdownOpen(false)}>Your profile</Link>
                <Link to="/create" className="block px-4 py-2 text-sm hover:bg-[#0366d6] hover:text-white" onClick={() => setDropdownOpen(false)}>New repository</Link>
                <Link to="/settings" className="block px-4 py-2 text-sm hover:bg-[#0366d6] hover:text-white" onClick={() => setDropdownOpen(false)}>Settings</Link>
                <div className="border-t border-[#30363d] my-1"></div>
                <button onClick={handleLogout} className="w-full text-left block px-4 py-2 text-sm hover:bg-[#0366d6] hover:text-white">Sign out</button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-semibold hover:text-white">Sign in</Link>
          <Link to="/signup" className="text-sm font-semibold border border-[#30363d] rounded-md px-3 py-1 hover:border-[#8b949e] transition-colors">Sign up</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
