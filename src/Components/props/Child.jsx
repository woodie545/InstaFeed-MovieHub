import React from 'react'

export default function child({icon, title, body}) {
  return (
    <section>
      <div className='bg-white p-7 space-y-4 w-98 rounded-2xl mt-10'>
          <p className='w-13 h-13 rounded-full bg-[#5DD9A0] text-2xl flex justify-center items-center text-[#14421d]'>{icon}</p>
          <h2 className='text-xl font-semibold'>{title}</h2>
          <p className='text-lg'>{body}</p>
      </div>
    </section>
  )
}
