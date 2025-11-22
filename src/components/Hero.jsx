import React from "react";
import Mesh from "../assets/Mesh1.png";
import ArrowRight from "../assets/arrow-right.png";


export default function Hero() {
  return (
    <section className="flex justify-center items-center bg-primary py-6">
      <img 
        src={Mesh} 
        alt="Mesh background" 
        className="block"
      />

       
   {/* Centered content */}
        <div className="absolute inset-0 flex items-center justify-center mt-10">
          <div
            className="
              w-[1280px]
              h-[444px]
              px-8
              flex
              flex-col
              items-center
              justify-center
              gap-2
              text-center
            "
          >
            {/* This is now PERFECTLY centered */}
            <p className="text-sm  font-semibold text-[#A259FF]">
              Seamless experience
            </p>

            <h1 className="text-4xl md:text-5xl font-manrope font-semibold leading-tight text-black50">
              Unleashing the Next
              <br />
              Generation of Card
              <br />
              Solutions
            </h1>

            <p className="mt-4 text-sm md:text-base text-[#B9B9C1] max-w-xl leading-relaxed">
              consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Ut enim ad minim veniam, quis
              nostrud
            </p>

            <button className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#6E2594] px-8 py-3 text-sm md:text-base font-semibold text-white">
            Unlock your Card

            <img
                src={ArrowRight}
                alt="arrow right"
                className="w-[20px] h-[20px]"
            />
            </button>

            <p className="mt-3 text-xs md:text-sm text-[#B9B9C1]">
              *No credit card required
            </p>
          </div>
        </div>
      
    </section>
  );
}
