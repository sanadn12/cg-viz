"use client"
import Hero from '@/components/Hero/Hero'
import More from '@/components/Hero/More'
import Navbar from '@/components/Navbar/Navbar'

const page = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <More/>
    </div>
  )
}

export default page