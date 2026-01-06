import React, { useState } from 'react';
import {
  Search,
  User,
  ShoppingCart,
  Globe,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';

export default function NergSolarNavbar() {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden">
      {/* TOP BAR */}
      <div className="bg-gray-50 border-b border-gray-200 px-4 md:px-6 lg:px-10 py-2 flex justify-between items-center text-xs">
        <div className="text-gray-700 truncate max-w-[60%] sm:max-w-none">
          Drivex Energy 24X7 Agent & Pre-sales Support Mon-Fri 6AM to 5PM +234
          (818) 363 6919
          <a href="#" className="underline ml-1 hover:text-blue-500 hidden sm:inline">
            Contact Us
          </a>
        </div>

        <div className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-blue-500">
          <Globe size={16} />
          <span className="hidden sm:inline">Nigeria (English)</span>
          <span className="sm:hidden">NG</span>
          <ChevronDown size={12} />
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <nav className="bg-white border-b border-gray-200 px-4 md:px-6 lg:px-10 py-4 sticky top-0 z-50">
        {/* MOBILE NAVBAR */}
        <div className="flex justify-between items-center md:hidden">
          {/* Menu Button */}
          <button
            className="p-2"
            onClick={() => setOpenMenu(!openMenu)}
            aria-label="Toggle menu"
          >
            {openMenu ? (
              <X size={26} className="text-gray-800" />
            ) : (
              <Menu size={26} className="text-gray-800" />
            )}
          </button>

          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <img
              src="/images/header_logo.png"
              alt="Drivex Energy Logo"
              className="h-8 w-auto object-contain"
            />
            <div className="leading-tight">
              <div className="text-xs font-bold text-gray-800">
                DRIVEX ENERGY
              </div>
              <div className="text-[9px] text-gray-500">
                Solar Powered Solutions
              </div>
            </div>
          </a>

          {/* Icons */}
          <div className="flex items-center gap-2">
            <Search size={20} />
            <User size={20} />
            <ShoppingCart size={20} />
          </div>
        </div>

        {/* DESKTOP NAVBAR */}
        <div className="hidden md:flex justify-between items-center gap-6">
          {/* Desktop Logo */}
          <a href="/" className="flex items-center gap-3">
            <img
              src="/images/header_logo.png"
              alt="Drivex Energy Logo"
              className="h-12 w-auto object-contain"
            />
            <div className="leading-tight">
              <div className="text-lg font-bold text-gray-800">
                DRIVEX ENERGY
              </div>
              <div className="text-xs text-gray-500">
                Solar Powered Solutions
              </div>
            </div>
          </a>

          {/* Links */}
          <ul className="flex gap-6">
            {[
              'Sale',
              'New Release',
              'Products',
              'Scenarios',
              'Explore',
              'Education',
              'Support',
            ].map((item) => (
              <li key={item}>
                <a
                  href={
                    item === 'Products'
                      ? '/products/all'
                      : `#${item.toLowerCase().replace(' ', '-')}`
                  }
                  className="text-gray-800 text-sm font-medium hover:text-cyan-500"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Icons */}
          <div className="flex items-center gap-3">
            <Search size={22} />
            <User size={22} />
            <ShoppingCart size={22} />
          </div>
        </div>
      </nav>

      {/* MOBILE MENU (UNDER NAVBAR) */}
      <div
        className={`
          md:hidden fixed left-0 right-0 top-[72px] bottom-0 z-40
          bg-gray-50 transition-all duration-300 ease-in-out
          ${
            openMenu
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 -translate-y-4 pointer-events-none'
          }
        `}
      >
        <div className="h-full flex flex-col items-center justify-center px-8">
          <ul className="space-y-6 text-center">
            {[
              'Sale',
              'New Release',
              'Products',
              'Scenarios',
              'Explore',
              'Education',
              'Support',
            ].map((item, i) => (
              <li
                key={item}
                className={`transition-all duration-300 ${
                  openMenu ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <a
                  href={
                    item === 'Products'
                      ? '/products/all'
                      : `#${item.toLowerCase().replace(' ', '-')}`
                  }
                  className="block text-gray-800 text-2xl font-medium hover:text-cyan-500"
                  onClick={() => setOpenMenu(false)}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <div className="absolute bottom-8 text-xs text-gray-500">
            © 2026 Drivex Energy
          </div>
        </div>
      </div>
    </div>
  );
}