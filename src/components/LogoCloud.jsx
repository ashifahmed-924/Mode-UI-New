import NuxtLogo from "../assets/nuxtlogo.png";
import Miro from "../assets/miro.png";
import Lottie from "../assets/lottie.png";
import Vise from "../assets/Wise.png";
import Dribbble from "../assets/dribble.png";
import Kinsta from "../assets/kinsta.png";
import AngelList from "../assets/angelist.png";
import Behance from "../assets/behance.png";

const logos = [
  { src: NuxtLogo, alt: "Nuxt" },
  { src: Miro, alt: "Miro" },
  { src: Lottie, alt: "LottieFiles" },
  { src: Vise, alt: "Wise" },
  { src: Dribbble, alt: "Dribbble" },
  { src: Kinsta, alt: "Kinsta" },
  { src: AngelList, alt: "AngelList" },
  { src: Behance, alt: "Behance" },
];

export default function LogoCloud() {
  return (
    <section className="w-full flex flex-col justify-center items-center gap-2 bg-white pt-8 pb-16 px-4 md:pt-8 md:pb-5 md:px-8 lg:pt-5 lg:pb-10 lg:px-20">
      <div className="max-w-6xl w-full flex flex-wrap justify-center items-center gap-x-8 gap-y-6">
        {logos.map((logo, index) => (
          <div
            key={index}
            className="flex items-center justify-center w-[calc((100%-96px)/4)] md:w-[calc((100%-128px)/5)] lg:w-[calc((100%-224px)/8)]"
          >
            <img
              src={logo.src}
              alt={logo.alt}
              className="h-6 w-auto md:h-8 shrink"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
