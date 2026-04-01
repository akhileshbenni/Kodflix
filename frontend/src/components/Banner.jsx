import { useState, useEffect } from 'react';
import tmdbAxios from '../utils/axios';
import requests from '../utils/requests';
import { Play, Info } from 'lucide-react';

const Banner = () => {
  const [movie, setMovie] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const request = await tmdbAxios.get(requests.fetchNetflixOriginals);
        const randomMovie = request.data.results[
          Math.floor(Math.random() * request.data.results.length - 1)
        ];
        setMovie(randomMovie);
      } catch (error) {
         console.error("Error fetching banner movie:", error);
      }
    }
    fetchData();
  }, []);

  function truncate(string, n) {
    return string?.length > n ? string.substr(0, n - 1) + '...' : string;
  }

  return (
    <header className="h-[60vh] md:h-[80vh] bg-cover bg-center text-white relative flex justify-center flex-col" style={{
      backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie?.backdrop_path}")`,
    }}>
      <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-transparent to-transparent" />
      <div className="absolute inset-0 bg-black/30" />
      
      <div className="relative pt-36 px-4 md:px-12 w-full max-w-7xl mx-auto flex-1">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-md">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>
        
        <div className="flex gap-3 mb-6">
          <button className="flex items-center gap-2 px-6 py-2 bg-white text-black font-bold rounded hover:bg-white/80 transition shadow-lg">
            <Play fill="currentColor" className="w-5 h-5"/> Play
          </button>
          <button className="flex items-center gap-2 px-6 py-2 bg-gray-500/70 text-white font-bold rounded hover:bg-gray-500/50 transition">
            <Info className="w-5 h-5"/> More Info
          </button>
        </div>
        
        <h1 className="w-full md:max-w-xl text-sm md:text-lg leading-snug text-shadow-md">
          {truncate(movie?.overview, 150)}
        </h1>
      </div>
      
      <div className="h-24 md:h-32 bg-gradient-to-t from-netflix-black to-transparent absolute bottom-0 w-full" />
    </header>
  );
};

export default Banner;
