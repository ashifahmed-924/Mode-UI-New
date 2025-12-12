import Globe from "../assets/globe.png";
import KeyIcon from "../assets/key.png";
import Lock from "../assets/lock.png";
import ArrowRight from "../assets/arrow-right1.png";

const features = [
  {
    icon: Globe,
    iconAlt: "globe icon",
    title: "Globally Accepted",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
  },
  {
    icon: KeyIcon,
    iconAlt: "key icon",
    title: "Biometric Integrated",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
  },
  {
    icon: Lock,
    iconAlt: "lock icon",
    title: "Fully Secured",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod",
  },
];

export default function Feature() {
  return (
    <section className="w-full bg-white py-5 flex flex-col items-center px-6 md:px-4 lg:px-20">
      {/* Title */}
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

      {/* Description */}
      <p className="text-lightgray2 text-center max-w-2xl mt-4">
        <span className="block md:hidden text-body-sm font-Regular">
          consectetur adipiscing elit, sed do eiusmod <br />
          tempor incididunt ut labore et dolore magna <br />
          aliqua.
        </span>
        <span className="hidden md:block text-base md:text-lg leading-relaxed">
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut <br />
          labore et dolore magna aliqua.
        </span>
      </p>

      {/* CTA */}
      <button className="mt-6 inline-flex items-center gap-2 text-primary font-semibold text-base">
        <span className="relative -top-[2px]">Compare all Pro features</span>
        <img src={ArrowRight} alt="arrow" className="w-5 h-5" />
      </button>

      {/* Cards */}
      <div
        className="
          mt-20 w-full max-w-5xl
          grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
          gap-y-14
          gap-x-14 md:gap-x-6 lg:gap-x-14
          place-items-center
        "
      >
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-6 text-center w-[280px] shrink-0"
          >
            <div className="w-16 h-16 rounded-full bg-bg-purple-light flex items-center justify-center">
              <img src={feature.icon} alt={feature.iconAlt} className="w-7 h-7" />
            </div>

            <h3 className="text-lg font-semibold text-black">{feature.title}</h3>

            <p className="text-text-tertiary text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
