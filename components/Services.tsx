import React from 'react'
import { AccordionBorders } from './ServicesUi'
import { div } from 'framer-motion/client'

const Services = () => {
  return (
    <div className='w-full lg:px-6 px-3 mx-auto pb-10'>
         <p className="font-semibold text-start lg:text-start text-sm md:text-base text-[7vw] sm:text-[5vw] lg:text-[2vw]">
            / SERVICES
          </p>
        <AccordionBorders />
    </div>
  )
}

export default Services
