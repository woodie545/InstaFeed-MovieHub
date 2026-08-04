import React from 'react'
import { Link } from 'react-router-dom'
import { List } from './Navlist'


function Header() {
  return (
    <div className='bg-white text-black p-3 flex justify-between px-6 drop-shadow-lg items-center sticky top-0'>
        <img src="./public/willow.png" alt="Logo" width={70}/>
        <nav className='space-x-5'>
            {/* <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/Contact">Contact</Link> */}

              {List.map((Link) => (
                <a key={Link.id} href={Link.path} className='hello'>{Link.title}</a>
              ))}

        </nav>
    </div>
  )
}

export default Header