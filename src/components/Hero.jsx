import React from "react";
import Mesh from "../assets/Mesh1.png";
import ArrowRight from "../assets/arrow-right.png";

export default function Hero() {
  return (
    // SECTION WRAPPER
    <section className="relative flex items-center justify-center bg-primary py-10 px-4 overflow-hidden">

      <img
  src={Mesh}
  alt="Mesh background"
  className="
    absolute
    top-12
    left-1/2
    -translate-x-1/2
    w-[90%]           /* adjust as needed */
    md:w-[70%]
    lg:w-[60%]
    h-auto            /* keeps original proportions */
    -z-10
    pointer-events-none
    select-none
  "
/>

      {/* CENTERED CONTENT */}
      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        
        {/* Label */}
        <p className="text-xs font-semibold text-[#A259FF] md:text-sm">
          Seamless experience
        </p>

        {/* Heading */}
        <h1 className="mt-3 font-manrope text-3xl font-semibold leading-tight text-black50 md:text-4xl lg:text-5xl">
          Unleashing the Next
          <br />
          Generation of Card
          <br />
          Solutions
        </h1>

        {/* Description */}
        <p className="mt-4 max-w-xl text-xs leading-relaxed text-[#B9B9C1] md:text-sm lg:text-base">
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
        </p>

        {/* CTA */}
        <button className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#6E2594] px-6 py-3 text-xs font-semibold text-white md:px-8 md:py-3 md:text-sm lg:text-base">
          Unlock your Card
          <img src={ArrowRight} className="h-5 w-5" alt="arrow right" />
        </button>

        {/* Footnote */}
        <p className="mt-3 text-[10px] text-[#B9B9C1] md:text-xs lg:text-sm">
          *No credit card required
        </p>
      </div>
    </section>
  );
}
