"use client";

import React from "react";

import { motion } from "framer-motion";
import { CardImage } from "./Card";
const Portfolio = () => {
  return (
    <div>
      <div className="flex  items-center justify-center px-4 sm:px-8 lg:px-12 pointer-events-none select-none z-0">
        <div className="relative">
          <motion.span
            initial="hidden"
            animate="show"
            className="
                text-[#111] font-black uppercase tracking-tighter leading-none
                text-[13vw] sm:text-[12vw] lg:text-[11vw] opacity-3
              "
          >
            PORTFOLIO
          </motion.span>
          <p className="font-bold text-center relative lg:bottom-16 bottom-2 lg:text-center text-sm md:text-base text-[5vw] sm:text-[4vw] lg:text-[3vw]">
            / SELECTED WORK
          </p>
          <div></div>
        </div>
      </div>
      {/* Card */}
      <div>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4 px-4 sm:px-8 lg:px-12 mb-10">
          <CardImage
            imageUrl="https://avatar.vercel.sh/shadcn1"
            title="Design systems meetup"
            description="A practical talk on component APIs, accessibility, and shipping faster."
            badges={["Featured", "Popular", "Tech", "Design", "React"]}
            onButtonClick={() => console.log("Visit Site")}
          />
          <CardImage
            imageUrl="https://avatar.vercel.sh/shadcn1"
            title="Design systems meetup"
            description="A practical talk on component APIs, accessibility, and shipping faster."
            badges={["Featured", "Popular", "Tech", "Design", "React"]}
            onButtonClick={() => console.log("View event")}
          />
          <CardImage
            imageUrl="https://avatar.vercel.sh/shadcn1"
            title="Design systems meetup"
            description="A practical talk on component APIs, accessibility, and shipping faster."
            badges={["Featured", "Popular", "Tech", "Design", "React"]}
            onButtonClick={() => console.log("View event")}
          />
          <CardImage
            imageUrl="https://avatar.vercel.sh/shadcn1"
            title="Design systems meetup"
            description="A practical talk on component APIs, accessibility, and shipping faster."
            badges={["Featured", "Popular", "Tech", "Design", "React"]}
            onButtonClick={() => console.log("View event")}
          />
          <CardImage
            imageUrl="https://avatar.vercel.sh/shadcn1"
            title="Design systems meetup"
            description="A practical talk on component APIs, accessibility, and shipping faster."
            badges={["Featured", "Popular", "Tech", "Design", "React"]}
            onButtonClick={() => console.log("View event")}
          />
          <CardImage
            imageUrl="https://avatar.vercel.sh/shadcn1"
            title="Design systems meetup"
            description="A practical talk on component APIs, accessibility, and shipping faster."
            badges={["Featured", "Popular", "Tech", "Design", "React"]}
            onButtonClick={() => console.log("View event")}
          />
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
