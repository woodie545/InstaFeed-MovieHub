import React from 'react'

function Home ()  {
  return (
    <section className=" min-h-screen flex justify-betweeen gap-9 px-5 py-19 ">
    <div className='space-y-6'>
        <h1 className=' text-4xl  font-bold'>WE AT WILLOWS CARE,  PLACE COMFORT AND CARE AS OUR MAJOR PRIORITY</h1>

        <p className=' text-lg'>At Willow Creek, we believe that exceptional support begins with a warm, nurturing environment. Nestled in a peaceful, beautifully designed setting, our facility offers a perfect blend of professional care and the comforting feeling of home.</p>

        <p className=' text-lg'>Whether relaxing in our modern, sunlit lounges or enjoying our vibrant, manicured outdoor gardens, our residents find a community built on dignity, connection, and peace of mind</p>

      </div>

      <img src="/public/bgHome.png" alt="" className='w-140 h-100 rounded-2xl'/>
    </section>
  )
}

export default Home
