import React from "react";

import Globe from "../assets/globe.png";
import KeyIcon from "../assets/key.png";
import Lock from "../assets/lock.png";
import ArrowRight from "../assets/arrow-right1.png";

export default function Feature() {
  return (
    <section className="w-full bg-white py-20 flex flex-col items-center px-6">

      {/* Heading */}
      <h2 className="text-4xl md:text-3xl font-medium font-manrope text-center text-black leading-tight">
        Elevating Card Programs with  
        <br />
        Cutting-Edge Technology
      </h2>

      {/* Subtitle */}
      <p className="text-[#6B7280] text-center max-w-2xl mt-4 text-base md:text-lg leading-relaxed">
        consectetur adipiscing elit, sed do eiusmod tempor incididunt ut<br />
        labore et dolore magna aliqua.
      </p>

      {/* Button */}
      <button className="mt-6 inline-flex items-center gap-2 text-[#6A1D9A] font-semibold text-base">
        <span className="relative -top-[2px]">
          Compare all Pro features
        </span>

        <img
          src={ArrowRight}
          alt="arrow"
          className="w-5 h-5 align-middle"
        />
      </button>

      {/* 3 Feature Cards */}
      <div className="mt-20 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-14 w-full max-w-5xl text-center">

        {/* Feature 1 */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#F4ECF8] flex items-center justify-center">
            <img src={Globe} alt="globe icon" className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-semibold text-black">Globally Accepted</h3>
          <p className="text-[#6B7280] text-sm leading-relaxed max-w-xs">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          </p>
        </div>

        {/* Feature 2 */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#F4ECF8] flex items-center justify-center">
            <img src={KeyIcon} alt="key icon" className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-semibold text-black">Biometric Integrated</h3>
          <p className="text-[#6B7280] text-sm leading-relaxed max-w-xs">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          </p>
        </div>

        {/* Feature 3 */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#F4ECF8] flex items-center justify-center">
            <img src={Lock} alt="lock icon" className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-semibold text-black">Fully Secured</h3>
          <p className="text-[#6B7280] text-sm leading-relaxed max-w-xs">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          </p>
        </div>

      </div>
    </section>
  );
}
