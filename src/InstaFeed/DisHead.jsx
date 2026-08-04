import React from 'react'
import { feed } from './Feed'

function DisHead() {
  return (
    <div className='flex justify-center items-center gap-2'>
        {feed.map ((feed) =>(
            <div className='text-white text-xs text-center'>
                <img
                 src={feed.profilePic} 
                 alt="" 
                 width="80"
                 className='pic2'
                />
                <p>{feed.username}</p>
            </div>
        ))}
    </div>
  )
}

export default DisHead