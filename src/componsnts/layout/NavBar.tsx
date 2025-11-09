'use client';
import React, { useState } from "react";

import { Menu } from "lucide-react";
import Logo from "../ui/Logo";
import NavLinks from "../ui/Navlink";
import AppButtons from "../ui/AppButton";
import { Search } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="flex justify-between items-center px-6 py-3">
        {/* Left - Menu Icon for Mobile */}
        <div className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <Menu className="w-6 h-6 cursor-pointer" />
        </div>

        {/* Logo */}
        <Logo />

        {/* Navigation Links */}
        <div className="hidden md:flex space-x-6">
          <NavLinks />
           <AppButtons />
           <div className="flex items-center space-x-4">
      {/* Search icon */}
      

      {/* Sign-in button */}
      <button className="hover:bg-blue-700 text-green-900 px-4 py-2 border-green-900 rounded-sm">
  Sign In
</button>
<button className="p-2 rounded-full hover:bg-gray-100 transition">
        <Search className="w-5 h-5 text-gray-700" />
      </button>

    </div>
      </div>
        </div>

        {/* App Buttons */}
       
        {/* search icon and sign in button  */}
        

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-inner">
          <NavLinks mobile />
        </div>
      )}
    </nav>
  );
};

export default Navbar;
