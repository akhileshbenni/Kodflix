import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, Bell, User } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  
  const token = localStorage.getItem('token');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className={`fixed w-full z-50 transition-colors duration-300 ${isScrolled ? 'bg-netflix-black' : 'bg-transparent'} flex items-center justify-between px-4 md:px-12 py-4`}>
      <div className="flex items-center gap-8">
        <Link to="/">
          <h1 className="text-netflix-red text-2xl md:text-4xl font-bold cursor-pointer uppercase tracking-wider">
            Netflix
          </h1>
        </Link>
        <div className="hidden md:flex gap-4 text-sm font-medium">
          <Link to="/" className="hover:text-gray-300 transition">Home</Link>
          <span className="hover:text-gray-300 transition cursor-pointer">TV Shows</span>
          <span className="hover:text-gray-300 transition cursor-pointer">Movies</span>
          <Link to="/mylist" className="hover:text-gray-300 transition">My List</Link>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <Search className="w-5 h-5 cursor-pointer hover:text-gray-300 transition" />
        <Bell className="w-5 h-5 cursor-pointer hover:text-gray-300 transition hidden md:block" />
        <div className="flex items-center gap-2 cursor-pointer group relative">
          <User className="w-6 h-6 bg-gray-600 rounded" />
          {token && (
            <div className="absolute top-8 right-0 bg-black border border-gray-800 p-2 rounded hidden group-hover:flex flex-col w-32">
              <span onClick={handleLogout} className="text-sm hover:underline cursor-pointer">Sign out</span>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
