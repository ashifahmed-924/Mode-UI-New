import React from "react";

import SpendingFrame from "../assets/spendingframe.png";
import Star from "../assets/star.png";
import Display from "../assets/display.png";
import ArrowRight from "../assets/arrow-right1.png";

export default function Features2() {
  return (
    <section className="w-full bg-white py-20 px-6 flex flex-col items-center">
      {/* Top title / subtitle / button */}
      <div className="max-w-3xl text-center">
        <h2 className="text-3xl md:text-4xl font-medium font-manrope text-center text-black leading-tight">
          Elevating Card Programs with
          <br />
          Cutting-Edge Technology
        </h2>

        <p className="text-[#6B7280] text-center max-w-2xl mx-auto mt-4 text-sm md:text-base lg:text-lg leading-relaxed">
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          <br />
          labore et dolore magna aliqua.
        </p>

        <button className="mt-6 inline-flex items-center gap-2 text-[#6A1D9A] font-semibold text-sm md:text-base">
          <span className="relative -top-[2px]">
            Compare all Pro features
          </span>
          <img
            src={ArrowRight}
            alt="arrow"
            className="w-5 h-5 align-middle"
          />
        </button>
      </div>

      {/* Bottom 2 cards */}
      {/* 
        grid-cols-1         → MOBILE & TABLET: vertical (one card under the other)
        lg:grid-cols-2      → DESKTOP: 2 cards side-by-side
      */}
      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl w-full">
        {/* LEFT CARD */}
        <div className="bg-[#FAF7FF] rounded-2xl p-6 sm:p-8 lg:p-10 flex items-center justify-center relative">
          <img
            src={Display}
            alt="phone display"
            className="
              w-[90%]      /* mobile: almost full width inside card */
              sm:w-[85%]   /* small tablets: slightly smaller */
              lg:w-[70%]   /* desktop: more breathing room */
            "
          />
        </div>

        {/* RIGHT CARD */}
        <div className="bg-[#FAF7FF] rounded-2xl p-6 sm:p-8 lg:p-10 flex items-center justify-center relative">
          {/* Star badge, positioned responsively so it doesn't look off on small screens */}
          <img
            src={Star}
            alt="sparkle"
            className="
              absolute
              top-4 left-4      /* mobile */
              sm:top-6 sm:left-6
              md:top-8 md:left-10
              lg:top-10 lg:left-16
              w-8 h-8
              md:w-10 md:h-10
            "
          />
          <img
            src={SpendingFrame}
            alt="spending widget"
            className="
              w-[90%]      /* mobile */
              sm:w-[85%]   /* tablet */
              lg:w-[70%]   /* desktop */
            "
          />
        </div>
      </div>
    </section>
  );
}
