import { MdCreditCard } from "react-icons/md";
import { FiHeadphones } from "react-icons/fi";

export default function CalltoAction() {
  return (
    <section className="w-full bg-white pt-4 pb-8 px-6 md:pt-4 lg:pt-2 flex flex-col items-center text-center border-b border-lightash">
      <h2 className="text-2xl md:text-4xl font-semibold text-black50 leading-snug">
        Unlock Limitless Possibilities with
        <br className="hidden md:block" />
        Our New Card Solutions
      </h2>

      <div className="flex flex-col md:flex-row gap-4 mt-8 justify-center items-center w-full">
        <button className="flex items-center justify-center gap-2 bg-primary text-white font-medium px-6 py-3 rounded-lg text-base w-full md:w-auto">
          Unlock your card
          <MdCreditCard className="w-5 h-5" />
        </button>

        <button className="flex items-center justify-center gap-2 bg-lightash text-lightgray2 font-medium px-6 py-3 rounded-lg text-base w-full md:w-auto">
          Customer support
          <FiHeadphones className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
