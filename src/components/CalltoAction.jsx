import React from "react";
import { MdCreditCard } from "react-icons/md";
import { FiHeadphones } from "react-icons/fi";

export default function CalltoAction() {
  return (
    <section className="w-full bg-white pt-10 pb-10 pr-20 pl-20 flex flex-col items-center text-center">

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-semibold text-black leading-snug">
        Unlock Limitless Possibilities with
        <br />
        Our New Card Solutions
      </h2>

      {/* Buttons */}
      <div className="flex gap-4 mt-8 flex-wrap justify-center">

        {/* Purple Button */}
        <button className="flex items-center gap-2 bg-[#5B1E7A] hover:bg-[#6B2490] text-white font-medium px-6 py-3 rounded-lg text-base">
          Unlock your card
          <MdCreditCard className="w-5 h-5" />
        </button>

        {/* Gray Button */}
        <button className="flex items-center gap-2 bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#374151] font-medium px-6 py-3 rounded-lg text-base">
          Customer support
          <FiHeadphones className="w-5 h-5" />
        </button>

      </div>
    </section>
  );
}
