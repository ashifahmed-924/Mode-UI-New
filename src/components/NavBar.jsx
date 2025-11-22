import React from "react";
import Logo from "../assets/Vector.svg"; // your uploaded logo
import ChevronDown from "../assets/chevron-down.svg"; // add this at the top
import LoginIcon from "../assets/log-in.svg";



export default function NavBar() {
  return (
    <header className="border-b border-slate-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        
        {/* Logo */}
        <img 
          src={Logo} 
          alt="Logo"
          className="h-40px w-116px" 
        />

        {/* Nav links */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
         <button
  type="button"
  className="inline-flex items-center gap-1 hover:text-slate-900"
>
  <span>Card access</span>
  <img 
    src={ChevronDown} 
    alt="arrow" 
    className="w-[20px] h-[20px]"
  />
</button>

          <a href="#" className="hover:text-slate-900">Banking</a>
          <a href="#" className="hover:text-slate-900">Processing</a>
          <a href="#" className="hover:text-slate-900">About</a>
          <a href="#" className="hover:text-slate-900">Carrier</a>
          <a href="#" className="hover:text-slate-900">Contact</a>
        </nav>

        {/* Login Button */}
       <button
  type="button"
  className="inline-flex items-center gap-2 rounded-md bg-slate-100 px-5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-200"
>
  <span>Login</span>
  <img
    src={LoginIcon}
    alt="login icon"
    className="w-[20px] h-[20px]"
  />
</button>

      </div>
    </header>
  );
}
