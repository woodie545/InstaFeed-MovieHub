import React from 'react'
import { useState, useEffect } from 'react'
import { BASE_URL, API_KEY } from './api'



function Mdisplay({movie}) {
    const [genre, setGenre] = useState({})
   
  
  // fetch movies form TMDB
  useEffect(() => {
    // to fetch genre
    const fetchGenre = async () => {
      const genreRes = await fetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}`)
      const genreData = await genreRes.json();
      const genreMap = {};
      genreData.genres.forEach(g => genreMap[g.id]=g.name);
      setGenre(genreMap)
      
    }
    fetchGenre();
  }, [])
  

  return (
    <div className=' w-304 '>
        {/* <section id='sort' className='flex justify-between items-center'>
            <div className='space-x-4'>
                <button className='bg-red-700 text-white mt-10 px-3 py-2 rounded-xl'>All</button>
                <button className='genreBtn'>Sci-Fi</button>
                <button className='genreBtn'>Drama</button>
                <button className='genreBtn'>Comedy</button>
                <button className='genreBtn'>Action</button>
                <button className='genreBtn'>Horror</button>
                <button className='genreBtn'>Romance</button>
            </div>

            <select name="" id="" className='bg-black mt-10 mr-9'>
                <option value="sort" selected disabled>Sort</option>
                <option value="acending">Acending</option>
                <option value="decending"> Decending</option>
            </select>
        </section> */}

        {/* <h1 className='mt-5 text-3xl font-bold'>Popular</h1> */}

        <section id='grid' className='grid grid-cols-4 mt-18 '>

            <div className='w-60 h-70 px-2 rounded-xl '>

                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title}  className='w-full h-full object-cover'/>

                <div className=' p-1 border border-[#363636] rounded-b-xl'>
                    <h1 id='title' className='text-xl font-bold'>{movie.title}</h1>
                    <p id='genre' >{genre[movie.genre_ids[0]]}</p>

                    <p id='rating' className='text-amber-600'>{movie.vote_average} ⭐</p>
                    <div className='flex justify-between '>
                        <p id='year' className='text-gray-700'>{movie.release_date?.split('-')[0]}</p>
                        <button className='bg-black text-white px-2 py-1 rounded-lg hover:bg-gray-800'>Delete</button>
                    </div>
                </div>
            </div>
        </section>

    </div>
  )
}

export default Mdisplay