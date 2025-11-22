import React from "react";

import NuxtLogo from "../assets/nuxtlogo.png";
import Miro from "../assets/miro.png";
import Lottie from "../assets/lottie.png";
import Vise from "../assets/Wise.png";
import Dribbble from "../assets/dribble.png";
import Kinsta from "../assets/kinsta.png";
import AngelList from "../assets/angelist.png";
import Behance from "../assets/behance.png";

export default function LogoCloud() {
  return (
    <section className="w-full flex justify-center -py-8 bg-white">
      <div className="max-w-6xl w-full flex items-center justify-between gap-10 px-6">
        
        <img src={NuxtLogo} alt="Nuxt" className="h-8 w-auto" />
        <img src={Miro} alt="Miro" className="h-8 w-auto" />
        <img src={Lottie} alt="LottieFiles" className="h-8 w-auto" />
        <img src={Vise} alt="Wise" className="h-8 w-auto" />
        <img src={Dribbble} alt="Dribbble" className="h-8 w-auto" />
        <img src={Kinsta} alt="Kinsta" className="h-8 w-auto" />
        <img src={AngelList} alt="AngelList" className="h-8 w-auto" />
        <img src={Behance} alt="Behance" className="h-8 w-auto" />

      </div>
    </section>
  );
}
