import NuxtLogo from "../assets/nuxtlogo.png";
import Miro from "../assets/miro.png";
import Lottie from "../assets/lottie.png";
import Wise from "../assets/Wise.png";
import Dribbble from "../assets/dribble.png";
import Kinsta from "../assets/kinsta.png";
import AngelList from "../assets/angelist.png";
import Behance from "../assets/behance.png";

const logos = [
  { src: NuxtLogo, alt: "Nuxt" },
  { src: Miro, alt: "Miro" },
  { src: Lottie, alt: "LottieFiles" },
  { src: Wise, alt: "Wise" },
  { src: Dribbble, alt: "Dribbble" },
  { src: Kinsta, alt: "Kinsta" },
  { src: AngelList, alt: "AngelList" },
  { src: Behance, alt: "Behance" },
];

export default function BrandLogos() {
  return (
    <section className="w-full py-12">
      <div
        className="container
          grid grid-cols-4
          items-center
          gap-x-6 gap-y-6
          md:grid-cols-5 md:gap-y-10
          lg:grid-cols-8 lg:gap-x-5 lg:gap-y-0
        "
      >
        {logos.map((logo, idx) => {
          const tabletPlacement =
            idx === 5 ? "md:col-start-2" : idx === 6 ? "md:col-start-3" : idx === 7 ? "md:col-start-4" : "";

          return (
            <div
              key={idx}
              className={`flex items-center justify-center ${tabletPlacement} lg:col-start-auto`}
            >
              <img
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                className="h-6 w-auto object-contain md:h-8"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
