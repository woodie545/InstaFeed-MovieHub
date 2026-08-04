import React from 'react'
import { CiMenuBurger } from 'react-icons/ci'
import { FaInstagram, FaRegHeart } from 'react-icons/fa'
import { GoHomeFill, GoPlus } from 'react-icons/go'
import { GrSearch } from 'react-icons/gr'
import { LuSquarePlay, LuSend } from 'react-icons/lu'
import { VscExtensions } from 'react-icons/vsc'

function Aside() {
  return (
    <div className='text-white p-5 space-y-6'>
        <span className='text-3xl flex'><FaInstagram/></span>

        <div className='text-3xl flex flex-col'>
           <button>
            <GoHomeFill/> 
           <span className='tooltip'>Home</span> 
           </button>

           <button>
            <LuSquarePlay/> 
            <span className='tooltip'>Feed</span> 
            </button>

           <button>
            <LuSend/> 
            <span className='tooltip'>Messege</span> 
            </button>

           <button>
            <GrSearch/> 
            <span className='tooltip'>Search</span> 
            </button>

           <button>
            <FaRegHeart/> 
            <span className='tooltip'>likes </span> 
            </button>

           <button>
            <GoPlus/> 
            <span className='tooltip'>Create</span> 
            </button>

        </div>
        
        <div className='text-3xl space-y-6'>
            <span className='flex'><CiMenuBurger/></span>
            <span className='flex'><VscExtensions/></span>
        </div>
    </div>
  )
}

export default Aside