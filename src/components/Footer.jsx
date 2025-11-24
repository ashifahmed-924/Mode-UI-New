import { FaGithub, FaDiscord } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io5";
import Logo from "../assets/Vector.svg";

const footerLinks = {
  company: ["About us", "Pricing", "Contact us", "Features"],
  product: ["Figma design system", "Ios kit", "Android kit", "Wireframe"],
  resources: ["Templates", "Landing pages", "Documentation", "Comp library"],
  legal: ["Privacy policy", "Terms & Conditions", "Disclaimer", "Affiliate programme"],
  support: ["Help centre", "Raise ticket", "Report", "Refund"],
};

const socialIcons = [
  { Icon: FaGithub, label: "GitHub" },
  { Icon: IoLogoLinkedin, label: "LinkedIn" },
  { Icon: FaDiscord, label: "Discord" },
];

function FooterLinkSection({ title, links }) {
  return (
    <div className="text-left md:text-left lg:text-center">
      <h3 className="font-semibold text-black50 mb-3">{title}</h3>
      <ul className="space-y-2 text-lightgray2">
        {links.map((link, index) => (
          <li key={index}>{link}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-white py-20 px-6 md:px-10 flex flex-col items-start lg:items-center text-left lg:text-center">
      <img
        src={Logo}
        alt="Mode UI logo"
        className="w-[84px] h-6 mb-4 mx-0 md:mx-auto"
      />

      <p className="text-text-secondary font-inter font-medium text-body-sm leading-[28px] max-w-[320px] text-left mx-0 md:max-w-2xl md:text-center md:mx-auto">
        Mode UI is a comprehensive design system that empowers
        <br className="hidden md:block" />
        designers and developers to create cohesive and visually stunning
        <br className="hidden md:block" />
        user interfaces across various platforms and devices
      </p>

      <div className="w-full max-w-6xl mx-auto border-b border-border-light mt-10 mb-10" />

      <div className="w-full max-w-6xl mx-auto lg:hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="flex flex-col gap-8 w-full">
            <FooterLinkSection title="Company" links={footerLinks.company} />
            <FooterLinkSection title="Resources" links={footerLinks.resources} />
            <FooterLinkSection title="Support" links={footerLinks.support} />
          </div>
          <div className="flex flex-col gap-8 w-full">
            <FooterLinkSection title="Product" links={footerLinks.product} />
            <FooterLinkSection title="Legal" links={footerLinks.legal} />
          </div>
        </div>
      </div>

      <div className="hidden lg:block w-full max-w-6xl mx-auto">
        <div className="grid grid-cols-5 gap-10 justify-items-center text-center">
          <FooterLinkSection title="Company" links={footerLinks.company} />
          <FooterLinkSection title="Product" links={footerLinks.product} />
          <FooterLinkSection title="Resources" links={footerLinks.resources} />
          <FooterLinkSection title="Legal" links={footerLinks.legal} />
          <FooterLinkSection title="Support" links={footerLinks.support} />
        </div>
      </div>

      <div className="flex items-center gap-6 mt-14 mx-0 md:mx-auto lg:mx-auto">
        {socialIcons.map(({ Icon, label }) => (
          <Icon
            key={label}
            className="text-text-muted w-5 h-5 cursor-pointer hover:text-black"
            aria-label={label}
          />
        ))}
      </div>

      <p className="text-text-tertiary text-sm mt-6 text-left md:text-center md:mx-auto lg:text-center">
        © 2023 Mode UI Inc. All Rights Reserved.
      </p>
    </footer>
  );
}
