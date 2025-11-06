"use client";

import React from "react";
import {
  Upload,
  Search,
  Compass,

} from "lucide-react";
import Link from "next/link";
import { FaDiscord } from "react-icons/fa";
import { HiOutlineUser } from "react-icons/hi2";
import { HiOutlineHome } from "react-icons/hi";
import { TbLayersSubtract } from "react-icons/tb";
import { MdOutlineShoppingCart } from "react-icons/md";
import { CgProfile } from "react-icons/cg";


const Navbar: React.FC = () => {
  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden z-[9999] md:flex fixed top-0 left-0 w-full z-50 px-6 py-4 items-center justify-between bg-[#131313] backdrop-blur-md shadow-md">
        {/* Left section: logo, menu, search */}
        <div className="flex items-center gap-6 flex-1 ml-10">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="3dimli Logo" className="h-[36px] w-auto" />
            <div className="w-px h-4 bg-gray-600"></div>
            <span className="text-[10px] text-gray-400 font-medium">
              BETA <br /> 2.0.0
            </span>
          </div>
          <div className="w-px h-8 bg-gray-600"></div>

          {/* Menu */}
          <ul className="hidden md:flex items-center gap-6 text-gray-300 ml-6 font-medium">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/discover" className="hover:text-white transition-colors">
                Discover
              </Link>
            </li>
            <li>
              <Link href="/features" className="hover:text-white transition-colors">
                Features
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="hover:text-white transition-colors">
                Pricing
              </Link>
            </li>
          </ul>

          {/* Search */}
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-4 pr-12 py-2 rounded-2xl border border-gray-700 text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <div className="absolute top-1/2 right-10 -translate-y-1/2 w-px h-5 bg-gray-400"></div>
            <Search className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 w-5 h-5 cursor-pointer" />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 ml-2">
          <Link
            href="#"
            className="bg-gradient-to-l from-[#0A1A3F] via-[#0A1A3F] to-[#0C387D] hover:from-[#0E2A5B] hover:via-[#0C387D] hover:to-[#1158C7] rounded-xl text-white px-6 py-3 transition-all font-medium flex items-center gap-2 shadow-md hover:shadow-lg"
          >
            <FaDiscord className="w-6 h-6" />
            Discord
          </Link>

          <Link
            href="#"
            className="relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-l from-[#0A1A3F] via-[#0A1A3F] to-[#0C387D]  hover:from-[#0E2A5B] hover:via-[#0C387D] hover:to-[#1158C7] text-white px-6 py-3 transition-all font-medium"
          >
            <Upload className="w-4 h-4 mr-1" />
            Upload
            <span className="shine" />
            <style jsx>{`
              @keyframes shine {
                0% {
                  transform: translateX(-150%) rotate(-60deg);
                }
                100% {
                  transform: translateX(150%) rotate(-60deg);
                }
              }
              .shine {
                position: absolute;
                top: -100%;
                left: -50%;
                width: 200%;
                height: 300%;
                background: linear-gradient(
                  -60deg,
                  transparent,
                  rgba(255, 255, 255, 0.5),
                  transparent
                );
                animation: shine 2.5s linear infinite;
                pointer-events: none;
              }
            `}</style>
          </Link>

          <button className="w-12 h-12 mr-8 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-gray-700 transition-colors">
            <HiOutlineUser className="w-6 h-6 text-gray-100" />
          </button>
        </div>
      </nav>

      {/* Mobile Navbar */}
      <div className="md:hidden">
        {/* Top bar */}
        <div className="fixed top-0 left-0 w-full flex items-center justify-between bg-[#131313] px-4 py-3 shadow-md z-50">
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="3dimli Logo" className="h-[25px] w-auto" />
                        <div className="w-px h-4 bg-gray-600"></div>

            <span className="text-[8px] text-gray-400 font-medium">
              BETA <br /> 2.0.0
            </span>
          </div>
                                  <div className="w-px ml-32 h-8 bg-gray-700"></div>

<div className="p-2 border border-gray-700 rounded-full">
  <Search className="text-gray-300 w-4 h-4" />
</div>
        </div>

        {/* Bottom bar */}
        <div className="fixed bottom-0 left-0 w-full bg-[#131313] border-t border-gray-700 flex justify-around items-center py-2 z-50 shadow-lg">
          <Link href="/" className="flex flex-col items-center text-gray-400 hover:text-white">
            <HiOutlineHome className="w-6 h-6" />
            <span className="text-[12px] mt-1">Home</span>
          </Link>

          <Link href="/discover" className="flex flex-col items-center text-gray-400 hover:text-white">
            <Compass className="w-6 h-6" />
            <span className="text-[12px] mt-1">Explore</span>
          </Link>

          <Link href="/features" className="flex flex-col items-center text-gray-400 hover:text-white">
            <TbLayersSubtract className="w-6 h-6" />
            <span className="text-[12px] mt-1">Features</span>
          </Link>

          <Link href="/cart" className="flex flex-col items-center text-gray-400 hover:text-white">
            <MdOutlineShoppingCart className="w-6 h-6" />
            <span className="text-[12px] mt-1">Cart</span>
          </Link>

          <Link href="/profile" className="flex flex-col items-center text-gray-400 hover:text-white">
            <CgProfile className="w-6 h-6" />
            <span className="text-[12px] mt-1">Profile</span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
