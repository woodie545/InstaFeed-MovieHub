import React from 'react'
import { movieList } from './MovieList'
import { useEffect, useRef, useState } from 'react'
import { RiMovie2Fill } from 'react-icons/ri';
import Mdisplay from './Mdisplay';
import { API_KEY, BASE_URL, IMG_URL } from './api';
import { getPopularMovies, fetchGenre, fetchSliderMovies} from './api';


function MMain() {
  const [movies, setMovies] = useState([]);
  const [genre, setGenre] = useState({})
  const sliderRef = useRef(null)

// fetch movies form TMDB
useEffect(() => {
  // to fetch genre
  const fetchMovies = async () => {
    const genreRes = await fetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}`)
    const genreData = await genreRes.json();
    const genreMap = {};
    genreData.genres.forEach(g => genreMap[g.id]=g.name);
    setGenre(genreMap)
    

    // to fetch movies 
    const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}` );
     const data = await res.json();
        // filter only 7.5 and above
      const highRated = data.results.filter((movie) => movie.vote_average >= 7.5);
      setMovies(highRated);

  }
  fetchMovies();
}, [])


  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return

    const cardWidth = 1216;

    const interval = setInterval(() =>{
      // if we reached the end, go back to the start
      if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth){
        slider.scrollTo({left: 0, behavior: "smooth"});
      } else {
        slider.scrollBy({left: cardWidth, behavior: "smooth"});
      }
    }, 5000);

    return () => clearInterval(interval); // for clean up
});

  return (
    <div id='main'>

      <main className='w-full text-white' >
      <section  ref={sliderRef} className='flex overflow-x-auto overflow-y-hidden w-304 ' style={{scrollbarWidth: 'none'}}>
       {movies.map((movie) => (
        
        <div key={movie.id} className='relative shrink-0 w-304 h-98 overflow-hidden scrollbar-hide '>

          {/* IMAGE */}
            <img src={`${IMG_URL}${movie.poster_path}`} alt={movie.title} className='w-full h-full object-cover '/>

          {/* GRADIENT */}
            <div className='absolute inset-0 h-98 left-0 bg-linear-to-t from-black/70 via-black/10 to-transparent '>
          </div>

          {/* TEXT */}
          <div id='text' className='absolute top-83 px-5 overflow-x-auto'>
            <h1 className='text-2xl font-bold'>{movie.title}</h1>

            <div className='flex gap-4 text-gray-400 items-center'>
              <span className='text-lg'><RiMovie2Fill/></span>
              <p id='year'>• {movie.release_date?.split('-')[0]}</p>
              <p id='genre'>• {genre[movie.genre_ids[0]]}</p>
            </div>
          </div>

        </div>
      ))}
      </section>
    </main>

   


    </div>
  )
}

export default MMain