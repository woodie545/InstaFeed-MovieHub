import React, { useState } from 'react'
import { feed } from './Feed'
import { CiBookmark, CiHeart } from 'react-icons/ci'
import { FaHeart, FaRegBookmark, FaRegComment, FaRegHeart } from 'react-icons/fa'
import { LuSend } from 'react-icons/lu';


function Display() {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);
  const [post, setPost] = useState(feed)
  const [saved, setSaved] = useState(false)

  const handleLikes = (id) => {
    const updatePosts =  post.map((post) => {
      if (post.id === id) {
        return {
          ...post,
          liked: !post.liked,
          likes: post.liked
          ? post.likes - 1
          : post.likes + 1,
        };

      }
        return post;
    });
    setPost(updatePosts)
  }

  function savedFn (id) {
    const updateSaved = post.map((s) =>{
     if (s.id === id) { 
      return {
        ...s,
        saved: !s.saved
      }
    }
      return s;
    })
    setSaved(updateSaved)
  }

  return (
    <div className='flex flex-col items-center text-white'>
      {post.map((feed) => (
  
        <div className='relative' key={feed.id}>

          {/* HEADER */}
          <div className='pt-5 flex pb-2 gap-2'>
              <img 
              src={feed.profilePic}
              width="30"
              className='pic'
              />

            <h1>{feed.username}</h1>
            <p className='text-gray-500'>.{feed.timePosted}</p>
          </div>

          {/* POST */}
          <div className={`border border-gray-500 rounded-md`}>
          {feed.postType === "image" ? (
            <img 
            src={feed.post}
            width="500"/>
          ) : (
            <video 
            src={feed.post}
            width="300"/>
            
          )}
          </div>


          {/* LIKES & COMMENTS */}
          <section className='flex justify-between w-125 pt-3'>
            <div className='flex gap-4 '>

            <div className='flex gap-1'>
            <span onClick={() => handleLikes(feed.id)} className='text-xl font-bold'>
              {feed.liked ? (
                <FaHeart color='red'/>
              ) : (<FaRegHeart/>)}
            </span>
            <p>{feed.likes}</p>
            </div>

            <div className='flex gap-2'>
              <span className='text-xl'><FaRegComment/></span>
              <span>{feed.comments}</span>
            </div>
              
              <span className='text-xl'><LuSend/></span>

              </div>

              <span className='text-xl' onClick={() => savedFn(feed.id)}>
                {feed.saved ?(<FaRegBookmark color='red'/>) :(<FaRegBookmark />)}
                </span>
          </section>

          {/* CAPTION */}
          <section className='pt-2'>
            <p className='text-sm'>{feed.caption}</p>
          </section>

        </div>
      ))}

    </div>
  )
}

export default Display