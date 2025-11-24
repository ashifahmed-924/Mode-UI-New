import { useState } from "react";
import { FaAngleDown } from "react-icons/fa6";
import { FiLogIn } from "react-icons/fi";
import { LuMenu } from "react-icons/lu";
import Logo from "../assets/Vector.svg";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-bordergray">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 md:px-8 lg:px-20 py-5">
        <img src={Logo} alt="Logo" className="h-4 w-[84px]" />

        <nav className="hidden lg:flex items-center gap-4 text-sm font-medium text-darkgray" aria-label="Main navigation">
          <button type="button" className="inline-flex items-center gap-1 text-darkgray">
            <span>Card access</span>
            <FaAngleDown className="h-4 w-4" />
          </button>
          <a href="#" className="text-darkgray">Banking</a>
          <a href="#" className="text-darkgray">Processing</a>
          <a href="#" className="text-darkgray">About</a>
          <a href="#" className="text-darkgray">Carrier</a>
          <a href="#" className="text-darkgray">Contact</a>
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-md bg-lightash px-5 py-2 text-sm font-semibold text-lightgray2"
          >
            <span>Login</span>
            <FiLogIn className="h-5 w-5 text-lightgray2" />
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="inline-flex items-center justify-center p-1 text-darkgray lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <LuMenu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="border-t border-borderb bg-white lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 text-sm font-medium text-darkgray" aria-label="Mobile navigation">
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-md px-1 py-2"
            >
              <span>Card access</span>
              <FaAngleDown className="h-4 w-4" />
            </button>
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
