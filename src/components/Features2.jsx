import SpendingFrame from "../assets/spendingframe.png";
import Star from "../assets/star.png";
import Display from "../assets/display.png";
import ArrowRight from "../assets/arrow-right1.png";

export default function Features2() {
  return (
    <section className="w-full bg-white py-5 flex flex-col items-center px-6">
      <h2 className="block md:hidden text-center font-manrope font-normal text-[24px] leading-[32px] text-black50">
        <span className="whitespace-nowrap">Elevating Card Programs</span>
        <br />
        <span className="whitespace-nowrap">with Cutting-Edge</span>
        <br />
        <span className="whitespace-nowrap">Technology</span>
      </h2>

      <h2 className="hidden md:block text-center font-manrope font-semibold text-4xl text-black">
        Elevating Card Programs with <br />
        Cutting-Edge Technology
      </h2>

      <p className="text-lightgray2 text-center max-w-2xl mt-4">
        <span className="block md:hidden text-body-sm font-normal">
          consectetur adipiscing elit, sed do eiusmod <br />
          tempor incididunt ut labore et dolore magna <br />
          aliqua.
        </span>
        <span className="hidden md:block text-base md:text-lg leading-relaxed">
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut <br />
          labore et dolore magna aliqua.
        </span>
      </p>

      <button className="mt-6 inline-flex items-center gap-2 text-primary font-semibold text-base">
        <span className="relative -top-[2px]">Compare all Pro features</span>
        <img src={ArrowRight} alt="arrow" className="w-5 h-5 align-middle" />
      </button>

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl">
        <div className="bg-bg-purple-lighter rounded-2xl p-6 sm:p-8 lg:p-10 flex items-center justify-center relative">
          <img
            src={Display}
            alt="phone display"
            className="w-[90%] sm:w-[85%] lg:w-[70%]"
          />
        </div>

        <div className="bg-bg-purple-lighter rounded-2xl p-6 sm:p-8 lg:p-10 flex items-center justify-center relative">
          <img
            src={Star}
            alt="sparkle"
            className="absolute top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-10 lg:top-10 lg:left-16 w-8 h-8 md:w-10 md:h-10"
          />
          <img
            src={SpendingFrame}
            alt="spending widget"
            className="w-[90%] sm:w-[85%] lg:w-[70%]"
          />
        </div>
      </div>
    </section>
  );
}
