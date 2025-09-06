import React, { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = ["Home", "Science of Glow", "Legends & Lore", "About Us"];

  return (
    <nav className="fixed top-0 w-full  backdrop-blur-md z-50 px-6 py-3 shadow-md">
      <div className="flex justify-between items-center">
        {/* Brand Name */}
        <h1
          className="text-white text-2xl tracking-wide"
          style={{ fontFamily: "'Asimovian', sans-serif" }}
        >
          Natural
        </h1>

        {/* Menu Button with hover */}
        <div
          className="relative"
          onMouseEnter={() => setIsMenuOpen(true)}
          onMouseLeave={() => setIsMenuOpen(false)}
        >
          <button className="text-white hover:text-amber-200 transition-colors duration-200 p-2 rounded-lg hover:bg-white/10">
            {isMenuOpen ? (
              <X className="h-7 w-7" />
            ) : (
              <Menu className="h-7 w-7" />
            )}
          </button>

          {/* Hover Menu with smooth animation */}
          <div
            className={`absolute right-0 mt-2 w-56 transition-all duration-300 ease-in-out transform ${
              isMenuOpen
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
            }`}
          >
            <div className="backdrop-blur-lg bg-black/30 rounded-lg shadow-xl border border-white/20 overflow-hidden">
              <div className="py-3">
                {navItems.map((item, index) => (
                  <a
                    key={item}
                    href="#"
                    className="block px-6 py-3 text-white hover:text-amber-200 hover:bg-white/10 transition-all duration-200 text-right group relative"
                  >
                    <span className="relative z-10">{item}</span>
                    {/* Hover background effect */}
                    <div className="absolute inset-0 bg-gradient-to-l from-amber-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                    {/* Animated border on hover */}
                    <div className="absolute right-0 top-0 h-full w-1 bg-amber-400 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-200 origin-top"></div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
