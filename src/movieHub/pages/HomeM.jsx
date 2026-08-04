import React from 'react'
import MMain from '../MMain'
import Mdisplay from '../Mdisplay'
import { useState, useEffect } from 'react';
import { SearchMovies, getPopularMovies } from '../api';


function HomeM({ searchTerm, isDark, setIsDark}) {

   const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true)
    const [selectedGenre, setSelectedGenre] = useState("All");

    const searchedMovies = movies.filter((movie) =>  movie.title.toLowerCase()
    .includes(searchTerm.toLowerCase())
    );


    function getGenre(genre) {
        setSelectedGenre(genre);
    }


    const genreIds = {
        "Sci-Fi": 878,
        Drama: 18,
        Comedy: 35,
        Action: 28,
        Horror: 27,
        Romance: 10749,
    };

   const filteredMovies = movies
  .filter((movie) =>
    movie.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  )
  .filter((movie) =>
    selectedGenre === "All"
      ? true
      : movie.genre_ids.includes(genreIds[selectedGenre])
  );

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies()
                setMovies(popularMovies)
            } catch (err) {
                console.log(err)
                setError("failed to load movies.....")
            }
            finally {
                setLoading (false)
            }
        }
        loadPopularMovies()
    }, [])

  return (
    <div className='overflow-x-hidden scrollbar-none'>

        <MMain/>
       
        <section id='sort' className='flex justify-between items-center pl-7'>
            <div className='space-x-4'>
                <button onClick={() => getGenre("All")} className='bg-red-700 text-white mt-10 px-3 py-2 rounded-xl'>All</button>
                <button onClick={() => getGenre("Sci-Fi")} className='genreBtn'>Sci-Fi</button>
                <button onClick={() => getGenre("Drama")} className='genreBtn'>Drama</button>
                <button onClick={() => getGenre("Comedy")} className='genreBtn'>Comedy</button>
                <button onClick={() => getGenre("Action")} className='genreBtn'>Action</button>
                <button onClick={() => getGenre("Horror")} className='genreBtn'>Horror</button>
                <button onClick={() => getGenre("Romance")} className='genreBtn'>Romance</button>
            </div>

            <select name="" id="" className={` mt-10 mr-9 ${isDark ?"bg-white text-black" :" bg-black text-white"}`}>
                <option value="sort" defaultValue={null}>Sort</option>
                <option value="acending">Acending</option>
                <option value="decending"> Decending</option>
            </select>
        </section>

     <h1 className='mt-5 text-3xl font-bold pl-7'>Popular</h1>

       <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-y-20 pl-7'>
        {filteredMovies.map(
          (movie) =>
             (
                <Mdisplay movie={movie} key={movie.id}/> 
              )
        )}
        </div>
    </div>
  )
}

export default HomeM