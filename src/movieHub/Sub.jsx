import React from 'react'

function Sub({movie}) {
  return (
    <div className='flex gap-4 items-center py-3 bg-[#0f0f0f] px-3'>
        <img src={movie.poster} alt="" className='w-7 h-7 rounded-full border'/>
        <p className='text-[14px]'>{movie.title}</p>
    </div>
  )
}

export default Sub