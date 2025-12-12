import Star from "../assets/star.png";
import Display from "../assets/display.png";
import ArrowRight from "../assets/arrow-right1.png";
import { FaArrowRight } from "react-icons/fa6";
import { CiCreditCard1 } from "react-icons/ci";
import { IoExpand } from "react-icons/io5";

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

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-10 max-w-6xl w-full">
        <div className="bg-bg-purple-lighter rounded-2xl p-6 sm:p-8 md:p-8 lg:p-10 flex items-center justify-center relative w-full h-full min-h-[300px] md:min-h-[350px] lg:min-h-[400px]">
          <img
            src={Display}
            alt="phone display"
            className="w-[90%] sm:w-[85%] md:w-[80%] lg:w-[70%]"
          />
        </div>

        <div className="bg-bg-purple-lighter rounded-2xl p-6 sm:p-8 md:p-8 lg:p-10 flex items-center justify-center relative w-full h-full min-h-[300px] md:min-h-[350px] lg:min-h-[400px]">
          
          <div className="bg-white p-4 rounded-xl border border-gray-300 text-left w-[270px] h-[180px] mx-auto">
            {/* Title */}
            <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
            <img
              src={Star}
              alt="star"
              className="w-8 h-9 -ml-9 -mt-6" />
            <h4 className="text-[17px] -ml-1 font-semibold">Spending</h4>
            </div>


              <IoExpand className="text-gray-400 w-4 h-4 cursor-pointer" />
            </div>

            {/* Card Text */}
            <div className="flex items-center gap-1 text-gray-500 text-[11px] mb-2 font-medium">
              <CiCreditCard1 className="text-[14px] text-secondary" />
              <p>9369 visa card</p>
            </div>

            {/* Amount */}
            <p className="text-[18px] font-semibold mb-2 flex items-end">
              127.14
              <span className="text-[9px] text-black font-medium ml-1 mb-[3px]">
                USD
              </span>
            </p>

            {/* Timestamp */}
            <p className="font-medium text-[9px] text-secondary mb-2 whitespace-nowrap">
              <span className="mr-1">vs Last week</span>
              <span>Last Purchased (Feb 24 19:59 UTC-5)</span>
            </p>

            {/* Progress Bar */}
            <div>
              <div className="flex justify-between text-[9px] text-gray-500 mb-1 font-base">
                <span>400 USD</span>
                <span>1000 USD</span>
                <span>5000 USD</span>
              </div>

              <div className="relative w-full h-1.5 bg-gray-200 rounded-full">
                {/* Filled */}
                <div
                  className="absolute top-0 left-0 h-1.5 bg-primary rounded-full"
                  style={{ width: "50%" }}
                ></div>

                {/* Divider lines */}
                <div className="absolute top-0 left-1/3 h-1.5 border border-white"></div>
                <div className="absolute top-0 left-2/3 h-1.5 border border-white"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
