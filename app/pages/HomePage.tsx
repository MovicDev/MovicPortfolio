import Experiences from '@/components/Experiences'
import Footer from '@/components/Footer'
import HeroSection from '@/components/HeroSection'
import NavigationBar from '@/components/NavigationBar'
import Portfolio from '@/components/Portfolio'
import Services from '@/components/Services'
import React from 'react'

const HomePage = () => {
  return (
    <div className=''>
      <div className='lg:max-w-7xl mx-auto'>
       <NavigationBar />
      </div>
            <main className="lg:max-w-7xl mx-auto">
                  <HeroSection />
                  <Portfolio />
            </main>
                  <Experiences />
                   <div className='lg:max-w-7xl mx-auto'>
                  <Services />
                   </div>
                  <Footer />
    </div>
  )
}

export default HomePage
