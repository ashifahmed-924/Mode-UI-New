import React from "react";
import { FaGithub } from "react-icons/fa";
import { FaDiscord } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io5";

import Logo from "../assets/Vector.svg";

export default function Footer() {
  return (
    <footer className="w-full bg-white py-20 px-6 md:px-10 flex flex-col items-start lg:items-center text-left lg:text-center">
      {/* Logo */}
      <img
        src={Logo}
        alt="Mode UI logo"
        className="w-[84px] h-[24px] mb-4"
      />

      {/* Description */}
      <p className="text-[#6B7280] max-w-2xl leading-relaxed">
        Mode UI is a comprehensive design system that empowers
        <br className="hidden md:block" />
        designers and developers to create cohesive and visually stunning
        <br className="hidden md:block" />
        user interfaces across various platforms and devices
      </p>

      {/* Divider */}
      <div className="w-full max-w-6xl border-b border-[#E5E7EB] mt-10 mb-10" />

      {/* ========= LINKS: MOBILE + TABLET (lg:hidden) ========= */}
      <div className="w-full max-w-6xl lg:hidden">
        {/* 
          Mobile: 1 column (grid-cols-1) → all sections vertical, left side
          Tablet: 2 columns (md:grid-cols-2)
            - Left column: Company + Resources + Support
            - Right column: Product + Legal
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Left column: Company, Resources, Support */}
          <div className="flex flex-col gap-8">
            {/* Company */}
            <div>
              <h3 className="font-semibold text-black mb-3">Company</h3>
              <ul className="space-y-2 text-[#4B5563]">
                <li>About us</li>
                <li>Pricing</li>
                <li>Contact us</li>
                <li>Features</li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-semibold text-black mb-3">Resources</h3>
              <ul className="space-y-2 text-[#4B5563]">
                <li>Templates</li>
                <li>Landing pages</li>
                <li>Documentation</li>
                <li>Comp library</li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="font-semibold text-black mb-3">Support</h3>
              <ul className="space-y-2 text-[#4B5563]">
                <li>Help centre</li>
                <li>Raise ticket</li>
                <li>Report</li>
                <li>Refund</li>
              </ul>
            </div>
          </div>

          {/* Right column: Product, Legal */}
          <div className="flex flex-col gap-8">
            {/* Product */}
            <div>
              <h3 className="font-semibold text-black mb-3">Product</h3>
              <ul className="space-y-2 text-[#4B5563]">
                <li>Figma design system</li>
                <li>Ios kit</li>
                <li>Android kit</li>
                <li>Wireframe</li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="font-semibold text-black mb-3">Legal</h3>
              <ul className="space-y-2 text-[#4B5563]">
                <li>Privacy policy</li>
                <li>Terms &amp; Conditions</li>
                <li>Disclaimer</li>
                <li>Affiliate programme</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ========= LINKS: DESKTOP ONLY (5 columns) ========= */}
      <div className="hidden lg:grid grid-cols-5 gap-10 w-full max-w-6xl text-left">
        {/* Company */}
        <div>
          <h3 className="font-semibold text-black mb-3">Company</h3>
          <ul className="space-y-2 text-[#4B5563]">
            <li>About us</li>
            <li>Pricing</li>
            <li>Contact us</li>
            <li>Features</li>
          </ul>
        </div>

        {/* Product */}
        <div>
          <h3 className="font-semibold text-black mb-3">Product</h3>
          <ul className="space-y-2 text-[#4B5563]">
            <li>Figma design system</li>
            <li>Ios kit</li>
            <li>Android kit</li>
            <li>Wireframe</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold text-black mb-3">Resources</h3>
          <ul className="space-y-2 text-[#4B5563]">
            <li>Templates</li>
            <li>Landing pages</li>
            <li>Documentation</li>
            <li>Comp library</li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="font-semibold text-black mb-3">Legal</h3>
          <ul className="space-y-2 text-[#4B5563]">
            <li>Privacy policy</li>
            <li>Terms &amp; Conditions</li>
            <li>Disclaimer</li>
            <li>Affiliate programme</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold text-black mb-3">Support</h3>
          <ul className="space-y-2 text-[#4B5563]">
            <li>Help centre</li>
            <li>Raise ticket</li>
            <li>Report</li>
            <li>Refund</li>
          </ul>
        </div>
      </div>

      {/* Social Icons */}
      <div className="flex items-center gap-6 mt-14">
        <FaGithub className="text-[#4B5563] w-5 h-5 cursor-pointer hover:text-black" />
        <IoLogoLinkedin className="text-[#4B5563] w-5 h-5 cursor-pointer hover:text-black" />
        <FaDiscord className="text-[#4B5563] w-5 h-5 cursor-pointer hover:text-black" />
      </div>

      {/* Copyright */}
      <p className="text-[#6B7280] text-sm mt-6">
        © 2023 Mode UI Inc. All Rights Reserved.
      </p>
    </footer>
  );
}
