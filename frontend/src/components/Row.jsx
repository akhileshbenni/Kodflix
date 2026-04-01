import { useState, useEffect } from 'react';
import tmdbAxios from '../utils/axios';
import { Plus, Play } from 'lucide-react';
import axios from 'axios';

const Row = ({ title, fetchUrl, isLargeRow = false }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const request = await tmdbAxios.get(fetchUrl);
      setMovies(request.data.results);
      return request;
    }
    fetchData();
  }, [fetchUrl]);

  const handleAddToList = async (movie) => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Please login to add to your list');

    try {
      await axios.post('http://localhost:5000/api/list/add', {
        movieId: movie.id.toString(),
        title: movie.title || movie.name,
        poster_path: movie.poster_path,
        backdrop_path: movie.backdrop_path,
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Added to list!');
    } catch (error) {
      if (error.response && error.response.status === 400) {
        alert('Movie already in list');
      } else {
        console.error('Error adding to list:', error);
      }
    }
  };

  return (
    <div className="ml-4 md:ml-12 mb-8">
      <h2 className="text-white text-xl md:text-2xl font-bold mb-4">{title}</h2>

      <div className="flex overflow-y-hidden overflow-x-scroll no-scrollbar p-4 -ml-4 space-x-4">
        {movies.map(
          (movie) =>
            ((isLargeRow && movie.poster_path) ||
            (!isLargeRow && movie.backdrop_path)) && (
              <div
                key={movie.id}
                className={`relative group shrink-0 transition-transform duration-300 hover:scale-110 cursor-pointer ${
                  isLargeRow ? 'w-[150px] md:w-[200px]' : 'w-[200px] md:w-[300px]'
                }`}
              >
                <img
                  className={`block object-cover w-full h-full rounded shadow-lg`}
                  src={`https://image.tmdb.org/t/p/w500/${
                    isLargeRow ? movie.poster_path : movie.backdrop_path
                  }`}
                  alt={movie.name}
                  loading="lazy"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-x-0 bottom-0 top-0 hidden group-hover:flex flex-col justify-end p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded">
                   <div className="flex items-center gap-2 mb-2">
                     <button className="bg-white p-2 rounded-full text-black hover:bg-white/80 transition">
                       <Play className="w-4 h-4" fill="currentColor" />
                     </button>
                     <button 
                       onClick={() => handleAddToList(movie)}
                       className="border-2 border-white/50 bg-black/50 p-2 rounded-full text-white hover:border-white transition"
                     >
                        <Plus className="w-4 h-4" />
                     </button>
                   </div>
                   <h3 className="text-white text-sm font-bold shadow-md">
                     {movie.title || movie.name}
                   </h3>
                </div>
              </div>
            )
        )}
      </div>
    </div>
  );
};

export default Row;
