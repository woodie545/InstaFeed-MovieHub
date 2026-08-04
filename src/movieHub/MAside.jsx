import React, { useState } from 'react'
import { CiMenuBurger } from 'react-icons/ci'
import { FaHome, FaRegHeart } from 'react-icons/fa'
import { FaPerson } from 'react-icons/fa6'
import { GoHomeFill, GoHorizontalRule, GoPlus } from 'react-icons/go'
import { LuSquarePlay } from 'react-icons/lu'
import { MdSubscriptions } from 'react-icons/md'
import Sub from './Sub'
import { movieList } from './MovieList'

function MAside({isOpen, setIsOpen}) {
 
  return (
    <main id='aside' className='row-span-2 sticky top-0 h-screen'>
      <div className='flex items-center px-3 py-6 text-2xl font-bold'>
        <CiMenuBurger onClick={() => setIsOpen(!isOpen)}/>
      </div>

      {isOpen ? (
        <div className='w-[190px] text-2xl space-y-5 pl-3 py-6'> 
          <GoHomeFill/>
           <LuSquarePlay/>
           <div className='border-t border-[#565656] p-3' >
            <h1 className='text-[16px] bg-[#565656] rounded-lg py-1 pl-2 text-white'>Subscription › </h1>
           {movieList.filter(movie => movie.rating >= 8.7)
           .map(movie =><Sub movie={movie} key={movie.id}/>) }
           </div>
        </div>
      ) : (
        <div className='flex items-center px-5 py-6 text-2xl font-bold flex-col gap-5'>
        <GoHomeFill/>
        <LuSquarePlay/>

        <div className='' id='button'>
        <MdSubscriptions/>
        <span className='toolstip'> {movieList.filter(movie => movie.rating >= 8.7)
           .map(movie =><Sub movie={movie} key={movie.id}/>) }</span>
        </div>

        <FaRegHeart/>
      </div>
      )
      }
    </main>
  )
}

export default MAside