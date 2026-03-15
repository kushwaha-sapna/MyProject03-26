import React from "react";
import logo from "../../assets/logo.jpg";

const Navbar = () => {
  return (
    <nav className="w-full bg-[#fdfafa] text-[#060218] fixed top-0 left-0 z-10 shadow-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-2">
        
        {/* Logo */}
        <img src={logo} alt="logo" className="w-40 md:w-44" />

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-[16px]">
          <li className="cursor-pointer hover:text-[#d4af37]">Home</li>
          <li className="cursor-pointer hover:text-[#d4af37]">Service</li>
          <li className="cursor-pointer hover:text-[#d4af37]">Company</li>
          <li className="cursor-pointer hover:text-[#d4af37]">Career</li>
          <li>
            <button className="bg-[#d4af37] text-[#212121] px-6 py-3 rounded-full cursor-pointer hover:opacity-90 transition">
              Free Guide
            </button>
          </li>
        </ul>

        {/* Mobile Button (Optional for now) */}
        <div className="md:hidden">
          <button className="text-2xl">☰</button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
