import Mesh from "../assets/Mesh1.png";
import ArrowRight from "../assets/arrow-right.png";

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center w-full bg-white py-10 px-4 overflow-hidden">
      <img
        src={Mesh}
        alt="Mesh background"
        className="absolute top-12 left-1/2 -translate-x-1/2 w-[90%] md:w-[50%] lg:w-[40%] h-auto z-0 pointer-events-none select-none"
      />

      <div className="relative z-10 mt-4 md:mt-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="text-xs font-semibold text-primary md:text-sm">
          Seamless experience
        </p>

        <h1 className="text-center font-manrope font-semibold text-[28px] leading-[36px] text-black50 mt-4 md:hidden">
          Unleashing the <br />
          Next Generation <br />
          of Card Solutions
        </h1>

        <h1 className="hidden md:block text-center font-manrope font-semibold text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] lg:text-[52px] lg:leading-[62px] text-black50 mt-4">
          Unleashing the Next <br />
          Generation of Card <br />
          Solutions
        </h1>

        <p className="max-w-xl text-lightgray2 font-inter text-xs leading-relaxed sm:text-sm lg:text-base mt-4">
          <span className="block sm:hidden">
            consectetur adipiscing elit, sed do <br />eiusmod tempor incididunt ut labore et <br />dolore magna aliqua. Ut enim ad minim <br />veniam, quis nostrud
          </span>
          <span className="hidden sm:block lg:hidden">
            consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et <br /> dolore magna aliqua. Ut enim ad minim veniam, quis <br />
            nostrud
          </span>
          <span className="hidden lg:block">
            consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et <br /> dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
          </span>
        </p>

        <button className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-primary text-base font-inter font-medium text-white w-[343px] h-[52px] md:w-auto md:h-auto md:px-8 md:py-3 md:text-sm lg:text-base px-6 py-3">
          Unlock your Card
          <img src={ArrowRight} className="h-5 w-5" alt="arrow right" />
        </button>

        <p className="mt-4 text-body-xxs text-lightgray2 md:text-xs lg:text-sm">
          *No credit card required
        </p>
      </div>
    </section>
  );
}
