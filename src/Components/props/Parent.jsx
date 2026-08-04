import React from 'react'
import Child from './Child'
import { MdCleanHands } from "react-icons/md"
import { BsPersonHeart } from 'react-icons/bs'
import { FaRegCalendarCheck } from 'react-icons/fa'



export default function Parent() {
  return (
   <main className='bg-linear-to-b from-[#5DD9A0] via-[#42A96E] to-[#206E30] min-h-screen p-5'>

      <h1 className='text-black text-3xl text-center p-10 font-bold'>What We Offer</h1>

      
      <section className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5'>

      <Child 
      icon={<MdCleanHands />}
      title='ALL YOUR HEALTHCARE NEEDS'
      body="Search for and book a doctor's appointment either in-clinic or a teleconsultation" />

      <Child
      icon={<BsPersonHeart />}
      title="VERIFIED PATIENTS REVIEWS"
      body="Doctor ratings are from patients who booked and visited the doctor through CareKonect."/>

      <Child
      icon={<FaRegCalendarCheck/>}
      title="YOUR BOOKING IS CONFIRMED"
      body="Your booking is automatically confirmed, as the doctor specifies his working hours and is notified of the booking details."/>

      </section>
   </main>
  )
}
