import React from "react";
import { FaStar } from "react-icons/fa";

import ProfileImage from "../assets/Profileimage.png";
import WiseLogo from "../assets/Wise.png";

export default function Testimonial() {
  return (
    <section className="w-full bg-white py-16 px-4 md:py-24 md:px-6 flex flex-col items-center text-center">
      
      {/* Logo */}
      <img 
        src={WiseLogo} 
        alt="Wise logo" 
        className="w-24 md:w-28 h-auto mb-8 md:mb-10"
      />

      {/* Testimonial Text */}
      <p className="text-base md:text-2xl lg:text-3xl font-medium text-[#1f1f1f] leading-relaxed max-w-4xl">
        I had the pleasure of experiencing the next generation
        <br className="hidden md:block" />
        of card solutions with this incredible product. It's
        <br className="hidden md:block" />
        refreshing to see such innovation in the financial
        <br className="hidden md:block" />
        industry.
      </p>

      {/* Profile */}
      <div className="mt-8 md:mt-10 flex flex-col items-center">
        {/* Profile Image */}
        <img 
          src={ProfileImage} 
          alt="Profile"
          className="w-14 h-14 md:w-16 md:h-16 rounded-full object-cover mb-2"
        />

        {/* Name */}
        <p className="text-base md:text-lg font-semibold text-[#1f1f1f]">
          Nick Babich
        </p>

        {/* Role */}
        <p className="text-xs md:text-sm text-[#6B7280] mb-2">
          Lead Designer
        </p>

        {/* ⭐⭐⭐⭐ Four Stars */}
        <div className="flex gap-1 mt-1">
          {[1, 2, 3, 4].map((i) => (
            <FaStar
              key={i}
              className="text-yellow-400 w-4 h-4 md:w-5 md:h-5"
            />
          ))}
        </div>
      </div>

    </section>
  );
}
