"use client";

import Image from "next/image";
import { motion, Variants, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { AiOutlineGithub } from "react-icons/ai";
import { BsEnvelope, BsLinkedin, BsTwitter } from "react-icons/bs";

const slideLeft: Variants = {
  hidden: { opacity: 0, x: -80 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

const slideRight: Variants = {
  hidden: { opacity: 0, x: 80 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroSection() {



  return (
    <div className="relative w-full min-h-screen lg:mt-48 mt-20">
      {/* Hero Name Section */}
      <section className="relative">
        <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-8 lg:px-12 pointer-events-none select-none z-0">
          <div className="flex gap-2 sm:gap-3">
            <motion.span
              variants={slideLeft}
              initial="hidden"
              animate="show"
              className="
                text-transparent bg-clip-text
                font-black uppercase tracking-tighter leading-none
                text-[13vw] sm:text-[12vw] lg:text-[11vw]
                [paint-order:stroke_fill]
                [-webkit-text-stroke:2px_#111]
              "
            >
              Movic
            </motion.span>

            <motion.span
              variants={slideRight}
              initial="hidden"
              animate="show"
              className="
                text-[#111] font-black uppercase tracking-tighter leading-none
                text-[13vw] sm:text-[12vw] lg:text-[11vw]
              "
            >
              Dev
            </motion.span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="relative z-10">
        <div className="lg:flex lg:items-center lg:justify-between lg:gap-8 mt-12">
          {/* Image Section - Hidden on mobile, visible on desktop */}
          <div className="relative flex items-center justify-center my-4 lg:my-0 order-1 lg:order-2">
            <div className="w-full max-w-70 md:max-w-md lg:max-w-lg mx-auto hidden lg:block">
              <Image
                src="/movic.png"
                alt="Hero Image"
                width={800}
                height={600}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>

          {/* Left Text Section */}
<motion.div 
  className="lg:p-3 lg:space-y-2 order-2 lg:order-1 px-6 md:px-8 lg:px-0 pt-5
             relative"
>
  {/* Background image container - ONLY on mobile */}
  <div 
    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 lg:hidden"
    style={{
      backgroundImage: "url('/movic.png')"
    }}
  />
  
  {/* Content - stays above the background */}
  <div className="relative z-10">
    <h1 className="text-2xl md:text-3xl font-bold text-start lg:text-start">
      Software Engineer
    </h1>
    <p className="lg:text-gray-600 mt-2 text-start lg:text-start text-sm md:text-base">
      Building innovative solutions for the future. <br />
      Specializing in both <span className="font-bold text-black">Web</span> and <span className="font-bold text-black">mobile development</span>.
    </p>
    <p className="lg:hidden block lg:text-gray-600 mt-2 text-start lg:text-start text-sm md:text-base">
      i'm a passionate frontend developer with strong experience building
      modern, responsive, and scalable web and mobile applications using
      React.js and React Native. I have hands-on experience developing
      user-friendly interfaces, integrating APIs, managing application
      state, and optimizing performance across platforms.
    </p>
    <p className="lg:hidden block lg:text-gray-600 mt-2 text-start lg:text-start text-sm md:text-base">
      I'm comfortable working with modern JavaScript (ES6+), component-based
      architecture, hooks, and popular tools such as Tailwind CSS, Git, GraphQL
      and RESTful services. I also enjoy translating UI/UX designs into
      clean, maintainable code that delivers great user experiences.
      Beyond technical skills, I am a strong problem solver, a quick
      learner, and a team player who communicates effectively and adapts
      easily to new challenges.
    </p>
    <div className="flex lg:justify-start justify-center mt-4">
      <button className="flex  text-center rounded-md gap-1.5 bg-black lg:px-6 px-20 py-3 text-white hover:bg-black/90 transition-colors">
        <a href="#">Let&apos;s Collaborate</a>
      </button>
    </div>
  </div>
</motion.div>

          {/* Social Media Section */}
          <div className="order-3 mt-8 lg:mt-0">
            <motion.div className="p-3 space-y-3 flex flex-col items-center justify-center px-6 md:px-8 lg:px-0">
              <h1 className="text-xl font-semibold mb-2">Connect with me</h1>

              <button type="button" className="w-full max-w-xs">
                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-5 rounded-full bg-transparent border border-black px-8 md:px-12 py-3 text-black hover:bg-black hover:text-white transition-colors duration-300 w-full"
                >
                  <AiOutlineGithub className="h-5 w-5 md:h-6 md:w-6" />
                  <span>GitHub</span>
                </a>
              </button>

              <button type="button" className="w-full max-w-xs">
                <a
                  href="https://linkedin.com/in/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-5 rounded-full bg-transparent border border-black px-8 md:px-12 py-3 text-black hover:bg-black hover:text-white transition-colors duration-300 w-full"
                >
                  <BsLinkedin className="h-5 w-5 md:h-6 md:w-6" />
                  <span>LinkedIn</span>
                </a>
              </button>

              <button type="button" className="w-full max-w-xs">
                <a
                  href="https://twitter.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-5 rounded-full bg-transparent border border-black px-8 md:px-12 py-3 text-black hover:bg-black hover:text-white transition-colors duration-300 w-full"
                >
                  <BsTwitter className="h-5 w-5 md:h-6 md:w-6" />
                  <span>Twitter</span>
                </a>
              </button>

              <button type="button" className="w-full max-w-xs">
                <a
                  href="mailto:ibrahimkolawole564@gmail.com"
                  className="flex items-center justify-center gap-5 rounded-full bg-transparent border border-black px-8 md:px-12 py-3 text-black hover:bg-black hover:text-white transition-colors duration-300 w-full"
                >
                  <BsEnvelope className="h-5 w-5 md:h-6 md:w-6" />
                  <span>Email</span>
                </a>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
      <div className="bg-transparent border-2 border-black hidden lg:flex  h-12 w-full rounded-bl-full  rounded-tr-full text-black text-center  items-center justify-center">
      <div className="overflow-hidden whitespace-nowrap">
        <div className="overflow-hidden whitespace-nowrap">
      <motion.div
        className="inline-block"
        animate={{
          x: [0, '-50%'],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <span className="mx-4 font-semibold uppercase">React.js</span>
        <span className="mx-4 font-semibold uppercase">Node.js</span>
        <span className="mx-4 font-semibold uppercase">Bootstrap</span>
        <span className="mx-4 font-semibold uppercase">Tailwind CSS</span>
        <span className="mx-4 font-semibold uppercase">React Native</span>
        <span className="mx-4 font-semibold uppercase">PHP</span>
        <span className="mx-4 font-semibold uppercase">WordPress</span>
        <span className="mx-4 font-semibold uppercase">Javascript</span>
        
      </motion.div>
    </div>
</div>
      </div>
    </div>
  );
}
