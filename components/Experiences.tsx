"use client"

import { motion } from 'framer-motion'
import React from 'react'

const Experiences = () => {
  const experiences = [
    {
      title: "IT Instructor",
      company: "Solarex IT World Solutions",
      duration: "Jan 2021 - jun 2022",
      description: "Conducted training sessions on various IT topics, including programming languages, web development, and software tools. Developed curriculum and materials to enhance the learning experience for students."
    },
    {
      title: "Graphic Designer",
      company: "Brand Creative Agency",
      duration: "Jan 2023 - Present",
      description: "Collaborate with clients to create visually appealing designs for marketing materials, websites, and social media. Utilize tools like Adobe Photoshop and Illustrator to bring creative concepts to life."
    },
    {
      title: "Frontend Software Engineer",
      company: "Mindsmaking",
      duration: "May 2025 - Present",
      description: "Develop and maintain user interfaces for web applications using React and Next.js. Collaborate with cross-functional teams to implement responsive designs and optimize performance for a seamless user experience."
    }
  ]
  return (
        <div className="relative bg-black pb-20 px-4 sm:px-8 lg:px-12 pointer-events-none select-none z-0 mb-10 pt-2">
          <div className="lg:max-w-7xl mx-auto">

          <motion.span
            initial="hidden"
            animate="show"
            className="
                text-white font-black uppercase tracking-tighter leading-none
                text-[13vw] sm:text-[10vw] lg:text-[10vw]  opacity-9
              "
          >
              EXPERIENCES
          </motion.span>
          <div>
          <p className="font-semibold text-white text-start relative lg:bottom-16 bottom-2 lg:text-start text-sm md:text-base text-[5vw] sm:text-[4vw] lg:text-[2vw]">
            / EXPERIENCES
          </p>
          </div>
          {experiences.map((exp, index) => (
            <div key={index} className=" p-4 mb-4 border-b border-gray-500">
              <div className='lg:flex grid justify-between items-baseline'>
            <div>
                <h3 className="text-2xl text-white">{exp.company}</h3>
              <p className="mt-2 text-xl text-white/50">{exp.title}</p>
            </div>
              <p className="text-xl text-white/50">{exp.duration}</p>
              </div>
            </div>
          ))}
          
        </div>
            </div>
  )
}

export default Experiences
