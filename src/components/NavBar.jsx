// src/components/NavBar.jsx
import React, { useState } from "react";

// Logo
import Logo from "../assets/Vector.svg";

// Icons
import { FaAngleDown } from "react-icons/fa6"; // dropdown arrow
import { FiLogIn } from "react-icons/fi"; // login icon
import { LuMenu } from "react-icons/lu"; // hamburger menu (tablet + mobile)

export default function NavBar() {
  // STATE: Controls the mobile/tablet dropdown menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b border-borderb">
      {/* ───────────────────────────────────────────────
          TOP NAVBAR WRAPPER
          Contains logo, desktop nav, login button, hamburger
      ─────────────────────────────────────────────── */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        
        {/* ───────────────────────────────────────────────
            LOGO (Visible on ALL screens)
        ─────────────────────────────────────────────── */}
        <img
          src={Logo}
          alt="Logo"
          className="h-[24px] w-auto"
        />

        {/* ───────────────────────────────────────────────
            DESKTOP NAVIGATION (Hidden on mobile/tablet)
            lg:flex → Visible only on DESKTOP (≥1024px)
        ─────────────────────────────────────────────── */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex">
          <button
            type="button"
            className="inline-flex items-center gap-1 text-Darkgray"
          >
            <span>Card access</span>
            <FaAngleDown className="h-[16px] w-[16px]" />
          </button>

          <a href="#" className="text-Darkgray">Banking</a>
          <a href="#" className="text-Darkgray">Processing</a>
          <a href="#" className="text-Darkgray">About</a>
          <a href="#" className="text-Darkgray">Carrier</a>
          <a href="#" className="text-Darkgray">Contact</a>
        </nav>

        {/* ───────────────────────────────────────────────
            RIGHT SIDE: LOGIN BUTTON + HAMBURGER
            Login is visible on ALL screens
            Hamburger appears ONLY on mobile/tablet (lg:hidden)
        ─────────────────────────────────────────────── */}
        <div className="flex items-center gap-3">

          {/* LOGIN BUTTON (Visible on ALL screens) */}
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-md bg-slate-100 px-5 py-2 
                       text-sm font-semibold text-Lightgray2 hover:bg-slate-200"
          >
            <span>Login</span>
            <FiLogIn className="h-[20px] w-[20px] text-Lightgray2" />
          </button>

          {/* ───────────────────────────────────────────────
              MOBILE + TABLET HAMBURGER MENU
              lg:hidden → hidden on DESKTOP, visible below 1024px
          ─────────────────────────────────────────────── */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            className="inline-flex items-center justify-center p-1 text-Darkgray lg:hidden"
          >
            <LuMenu className="h-5 w-5" />
          </button>

        </div>
      </div>

      {/* ───────────────────────────────────────────────
          MOBILE + TABLET DROPDOWN NAV MENU
          Only visible when hamburger is opened
          lg:hidden → never show this on desktop
      ─────────────────────────────────────────────── */}
      {isMenuOpen && (
        <div className="border-t border-borderb bg-white lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 
                          text-sm font-medium text-Darkgray">

            {/* DROPDOWN ITEM: Card Access */}
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-md px-1 py-2"
            >
              <span>Card access</span>
              <FaAngleDown className="h-[16px] w-[16px]" />
            </button>

            {/* REGULAR NAV LINKS */}
            <a href="#" className="block rounded-md px-1 py-2">Banking</a>
            <a href="#" className="block rounded-md px-1 py-2">Processing</a>
            <a href="#" className="block rounded-md px-1 py-2">About</a>
            <a href="#" className="block rounded-md px-1 py-2">Carrier</a>
            <a href="#" className="block rounded-md px-1 py-2">Contact</a>
          </nav>
        </div>
      )}
    </header>
  );
}
