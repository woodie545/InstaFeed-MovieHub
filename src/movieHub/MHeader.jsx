import React from 'react'
import { FaMoon } from 'react-icons/fa'
import { GoPlus } from 'react-icons/go'
import { useState } from 'react'
import { IoSunnySharp } from 'react-icons/io5'
import { GrSearch } from 'react-icons/gr'

function MHeader({isDark, setIsDark,  searchTerm, setSearchTerm,}) {
  return (
    <div id='header' className={`${isDark ?"bg-white " :"bg-[#080808bd]"} flex justify-between items-center py-3 px-5  sticky top-0 z-10`}>
        <span><img src="public/movtube.png" alt=""  width={90}/></span>

        <div className='bg-[#363636] border border-[#363636] rounded-full flex items-center justify-center'>
            <input type="text" id='search' value={searchTerm}  onChange={(e) => setSearchTerm(e.target.value)} className={`${isDark ?"bg-white"  :"bg-black"} rounded-l-full w-90 h-8 px-4 outline-none`} placeholder='Search' />
            <span className='px-3 text-white'><GrSearch/></span>
        </div>

        <div className='flex gap-4'>
            <button className='bg-[#363636] px-3 py-2 rounded-full flex items-center justify-center gap-3 text-white'> <GoPlus className='text-2xl'/> Create</button>
            <button onClick={() => setIsDark(!isDark)}>{isDark ?<img src="public/TOOGLE SWITCH (OFF).png" alt="" width={46}/> : <img src="public/TOOGLE SWITCH (ON).png" alt="" width={46} /> }</button>
        </div>


    </div>
  )
}
export default MHeader