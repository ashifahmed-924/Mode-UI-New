import React from "react";
import { FaStar } from "react-icons/fa";

import ProfileImage from "../assets/Profileimage.png";
import WiseLogo from "../assets/Wise.png";

export default function Testimonial() {
  return (
    <section className="w-full bg-white py-24 px-6 flex flex-col items-center text-center">
      
      {/* Logo */}
      <img 
        src={WiseLogo} 
        alt="Wise logo" 
        className="w-28 h-auto mb-10"
      />

      {/* Testimonial Text */}
      <p className="text-xl md:text-3xl font-medium text-[#1f1f1f] leading-relaxed max-w-4xl">
        I had the pleasure of experiencing the next generation
        <br />
        of card solutions with this incredible product. It's
        <br />
        refreshing to see such innovation in the financial
        <br />
        industry.
      </p>

      {/* Profile */}
      <div className="mt-10 flex flex-col items-center">

        {/* Profile Image */}
        <img 
          src={ProfileImage} 
          alt="Profile"
          className="w-16 h-16 rounded-full object-cover mb-2"
        />

        {/* Name */}
        <p className="text-lg font-semibold text-[#1f1f1f]">
          Nick Babich
        </p>

        {/* Role */}
        <p className="text-sm text-[#6B7280] mb-2">
          Lead Designer
        </p>

        {/* ⭐⭐⭐⭐ Four Stars (React Icons) */}
        <div className="flex gap-1 mt-1">
          {[1, 2, 3, 4].map((i) => (
            <FaStar 
              key={i} 
              className="text-yellow-400 w-5 h-5" 
            />
          ))}
        </div>
      </div>

    </section>
  );
}
