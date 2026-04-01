import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { Minus, Play } from 'lucide-react';

const MyList = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchList = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const { data } = await axios.get('http://localhost:5000/api/list', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMovies(data.movies);
      } catch (error) {
        console.error('Error fetching list:', error);
      }
    };
    fetchList();
  }, []);

  const handleRemove = async (movieId) => {
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`http://localhost:5000/api/list/remove/${movieId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMovies(movies.filter(m => m.movieId !== movieId));
    } catch (error) {
      console.error('Error removing from list:', error);
    }
  };

  return (
    <div className="bg-netflix-black min-h-screen">
      <Navbar />
      
      <div className="pt-24 px-4 md:px-12">
        <h1 className="text-white text-3xl md:text-4xl font-bold mb-8">My List</h1>
        
        {movies.length === 0 ? (
          <p className="text-gray-400 text-lg">You haven't added any movies to your list yet.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {movies.map((movie) => (
              <div
                key={movie.movieId}
                className="relative group w-full transition-transform duration-300 hover:scale-105 cursor-pointer"
              >
                <img
                  className="block object-cover w-full h-full rounded shadow-lg"
                  src={`https://image.tmdb.org/t/p/w500/${movie.backdrop_path || movie.poster_path}`}
                  alt={movie.title}
                  loading="lazy"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-x-0 bottom-0 top-0 hidden group-hover:flex flex-col justify-end p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded">
                   <div className="flex items-center gap-2 mb-2">
                     <button className="bg-white p-2 rounded-full text-black hover:bg-white/80 transition">
                       <Play className="w-4 h-4" fill="currentColor" />
                     </button>
                     <button 
                       onClick={() => handleRemove(movie.movieId)}
                       className="border-2 border-white/50 bg-black/50 p-2 rounded-full text-white hover:border-white transition"
                     >
                        <Minus className="w-4 h-4" />
                     </button>
                   </div>
                   <h3 className="text-white text-sm font-bold shadow-md">
                     {movie.title}
                   </h3>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyList;
