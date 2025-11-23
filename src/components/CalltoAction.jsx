import React from "react";
import { MdCreditCard } from "react-icons/md";
import { FiHeadphones } from "react-icons/fi";

export default function CalltoAction() {
  return (
    <section className="w-full bg-white py-16 px-6 flex flex-col items-center text-center">

      {/* Heading */}
      <h2 className="text-2xl md:text-4xl font-semibold text-black leading-snug">
        Unlock Limitless Possibilities with
        <br className="hidden md:block" />
        Our New Card Solutions
      </h2>

      {/* Buttons */}
      {/* 
         flex-col → MOBILE: buttons stacked vertically
         md:flex-row → TABLET+DESKTOP: horizontal buttons
         gap-4 → spacing between buttons
      */}
      <div className="flex flex-col md:flex-row gap-4 mt-8 justify-center items-center w-full">

        {/* Purple Button */}
        <button className="flex items-center justify-center gap-2 bg-[#5B1E7A] hover:bg-[#6B2490] text-white font-medium px-6 py-3 rounded-lg text-base w-full md:w-auto">
          Unlock your card
          <MdCreditCard className="w-5 h-5" />
        </button>

        {/* Gray Button */}
        <button className="flex items-center justify-center gap-2 bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#374151] font-medium px-6 py-3 rounded-lg text-base w-full md:w-auto">
          Customer support
          <FiHeadphones className="w-5 h-5" />
        </button>

      </div>
    </section>
  );
}
