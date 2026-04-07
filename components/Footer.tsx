import React from 'react'

const Footer = () => {
  return (
    <div className='bg-black text-white py-10'>
      <div className='lg:max-w-7xl mx-auto px-4 sm:px-8 lg:px-12'>
        <p>&copy; {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
      </div>
    </div>
  )
}

export default Footer