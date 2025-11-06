"use client";

import React, { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import {
  Box,
  Tag,
  Users,
  Heart,
  Download,
  Star,
  Headphones,
  Upload,
  Layers,
  Search,
  LayoutGrid,
  ShoppingCart,
} from "lucide-react";

/* headlines */
const headlines = [
  "Discover, Buy, and Sell Digital Products",
  "Sell for Free, Pay Only When You Earn",
  "Instant Payouts, Full Control, No Limits",
  "Buy Once, Download Anytime, Keep Forever",
];


/* typing rotating heading */
export function RotatingHeading() {
  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = headlines[index];
    const typingSpeed = isDeleting ? 70 : 70;

    const timeout = setTimeout(() => {
      if (!isDeleting && displayText.length < fullText.length) {
        setDisplayText(fullText.slice(0, displayText.length + 1));
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(fullText.slice(0, displayText.length - 1));
      } else if (!isDeleting && displayText.length === fullText.length) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText.length === 0) {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % headlines.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, index]);

  return (
    <div className="relative flex items-center justify-center text-center">
      <h1 className="text-2xl md:text-5xl font-bold leading-tight text-white">
        {displayText}
        <span className="inline-block w-[8px] h-6 md:h-12 bg-white ml-2 animate-blink translate-y-[6px]" />
      </h1>

      <style jsx>{`
        @keyframes blink {
          0%, 50%, 100% {
            opacity: 1;
          }
          25%, 75% {
            opacity: 0;
          }
        }
        .animate-blink {
          animation: blink 1s infinite;
        }
      `}</style>
    </div>
  );
}

/* icon data */
const icons = [
  { icon: Box, color: "text-indigo-500" },
  { icon: Tag, color: "text-orange-400" },
  { icon: Users, color: "text-purple-400" },
  { icon: Heart, color: "text-red-500" },
  { icon: Download, color: "text-cyan-400" },
  { icon: Star, color: "text-yellow-400" },
  { icon: Headphones, color: "text-gray-400" },
    { icon: Layers, color: "text-pink-500" },

  { icon: Upload, color: "text-teal-400" },
  { icon: Search, color: "text-blue-500" },
  { icon: LayoutGrid, color: "text-orange-500" },
  { icon: ShoppingCart, color: "text-green-400" },
];

/* fixed icon layout (X,Y in px relative to center) */
const fixedPositions = [
  { x: -630, y: -250 },
  { x: -460, y: -120 },
  { x: -680, y: -30 },
  { x: -640, y: 250 },
  { x: -470, y: 100 },
  { x: -350, y: 310 },
  { x: -120, y: 300 },
    { x: 90, y: 410 },

  { x: 600, y: 130 },
  { x: 410, y: -30 },
  { x: 360, y: 280 },
  { x: 560, y: -230 },
];

const mobilePositions = [
  { x: -170, y: -160 },
  { x: -150, y: 110 },
  { x: -20, y: 170 },
  { x: 130, y: -140 },
  { x: 90, y: 120 },
];

/* variants */
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};
/* Small sub-component for each floating icon */
interface FloatingIconProps {
  IconComp: React.ElementType;
  color: string;
  pos: { x: number; y: number };
  info: { title: string; desc: string };
  index: number;
  scrollProgress: number;
  totalIcons: number;
}

const FloatingIcon: React.FC<FloatingIconProps> = ({
  IconComp,
  color,
  pos,
  info,
  index,
  scrollProgress,
  totalIcons,
}) => {
  const [hovered, setHovered] = useState(false);
  const openUpward = pos.y > 150;

  // 👇 Sequential fade out logic
const step = 1 / totalIcons; // each icon gets its own scroll slice
const fadeStart = index * step * 0.8; // controls spacing between icons
const fadeEnd = fadeStart + step * 1.2;

// Compute opacity for this icon
const opacity =
  scrollProgress < fadeStart
    ? 1
    : scrollProgress > fadeEnd
    ? 0
    : 1 - (scrollProgress - fadeStart) / (fadeEnd - fadeStart);

// Compute motion offset — move later for later icons
const moveMultiplier = Math.max(scrollProgress - fadeStart, 0);

  return (
<motion.div
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{
    opacity:
      scrollProgress === 0
        ? 1
        : scrollProgress < fadeStart
        ? 1
        : scrollProgress > fadeEnd
        ? 0
        : 1 - (scrollProgress - fadeStart) / (fadeEnd - fadeStart),
    scale: 1 - scrollProgress * 0.2,
    x: pos.x * (1 - scrollProgress * 0.7),
    y: pos.y * (1 - scrollProgress * 0.7) - scrollProgress * 80,
  }}
  transition={{ duration: 0.8, ease: "easeOut" }}

  className="absolute left-1/2 top-1/2"
  onMouseEnter={() => setHovered(true)}
  onMouseLeave={() => setHovered(false)}
>

      <div className="relative flex flex-col items-center">
        <div className="p-2 md:p-6 bg-white/20 rounded-full backdrop-blur-md shadow-xl border hover:bg-white border-white/20">
          <IconComp className={`w-4 h-4 md:w-6 md:h-6 ${color}`} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: openUpward ? -10 : 10, scale: 0.9 }}
          animate={
            hovered
              ? { opacity: 1, y: openUpward ? -20 : 20, scale: 1 }
              : { opacity: 0, y: openUpward ? -10 : 10, scale: 0.9 }
          }
          transition={{ duration: 0.25 }}
          className={`absolute ${
            openUpward ? "bottom-full -mb-2" : "top-full -mt-2"
          } w-[200px] md:w-[260px] bg-[#121212] border-2 border-dashed border-white/30 rounded-2xl shadow-lg text-left px-4 py-3 z-50`}
        >
          <div className="flex items-center gap-2 mb-1">
            <IconComp className={`w-4 h-4 ${color}`} />
            <h3 className="text-sm font-semibold text-center text-white">
              {info.title}
            </h3>
          </div>
          <p className="text-sm text-center text-gray-400">{info.desc}</p>
        </motion.div>
      </div>
    </motion.div>
  );
};




/* main hero */
const Hero = () => {
    const [scrollProgress, setScrollProgress] = useState(0);

useEffect(() => {
  const handleScroll = () => {
    const scrollY = window.scrollY;
const maxScroll = 1200; 
    const progress = Math.min(scrollY / maxScroll, 1);
    setScrollProgress(progress);
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <div className="relative min-h-screen  flex flex-col items-center justify-center text-center overflow-hidden bg-[#020202] text-white">
      {/* Fixed floating icons */}
{/* Fixed floating icons */}
<motion.div
  className="absolute inset-0 overflow-hidden z-50"
  animate={{
    opacity: 1 - scrollProgress,
    scale: 1 - scrollProgress * 0.3,
    y: scrollProgress * 150,
  }}
  transition={{ duration: 0.3, ease: "easeOut" }}
>
{icons
  .slice(0, isMobile ? 5 : icons.length)
  .map((Icon, index) => {
    const IconComp = Icon.icon;
    const pos = isMobile ? mobilePositions[index] : fixedPositions[index];

    const infoData = [
      { title: "3D Models", desc: "Browse thousands of high-quality 3D models for your projects. Filter by category, style, format, and more." },
      { title: "Pricing", desc: "Flexible pricing options for creators and businesses." },
      { title: "Community", desc: "Join thousands of 3D artists and designers." },
      { title: "Favorites", desc: "Save models you love for quick access later." },
      { title: "Downloads", desc: "Instant access to your purchased items." },
      { title: "Featured Models", desc: "Discover our handpicked selection of premium 3D models and assets from top creators." },
      { title: "Support", desc: "Get help when you need it from our friendly support team." },
      { title: "Collections", desc: "Curated sets of models for specific projects and needs." },
      { title: "Upload Models", desc: "Share your creations with our community. Upload your 3D models and reach thousands of potential buyers." },
      { title: "Search", desc: "Find exactly what you need with our powerful search tools." },
      { title: "Categories", desc: "Explore our organized collection by categories." },
      { title: "Checkout", desc: "Fast and secure payments for your 3D model purchases." },
    ];

    return (
      <FloatingIcon
        key={index}
        IconComp={IconComp}
        color={Icon.color}
        pos={pos}
        info={infoData[index]}
        index={index}
        scrollProgress={scrollProgress}
        totalIcons={isMobile ? 5 : icons.length}
      />
    );
  })}
</motion.div>



    {/* Content */}
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{
    opacity: scrollProgress < 0.6 ? 1 : 1 - (scrollProgress - 0.6) / 0.4,
    y: scrollProgress * 50,
  }}
  transition={{ duration: 0.8, ease: "easeOut" }}

  className="z-10 max-w-2xl md:mt-44 px-6"
>

  {/* Reserve fixed height so typing doesn't push content */}
  <motion.div
    variants={itemVariants}
    className="h-[90px] md:h-[120px] flex items-center justify-center"
  >
    <RotatingHeading />
  </motion.div>

  <motion.p
    variants={itemVariants}
    className="text-gray-400 text-xs md:text-xl md:mt-10 mb-8 max-w-2xl mx-auto"
  >
    Your one-stop digital platform for 3D models and digital creations.
    <br />
    Join our community of creators and collectors today.
  </motion.p>

  <motion.button
    variants={itemVariants}
    whileTap={{ scale: 0.95 }}
    className="relative overflow-hidden border md:mt-8 border-white/20 px-4 py-2 md:px-12 md:py-3 rounded-full font-medium text-white transition-all duration-500 hover:bg-white/10 group"
  >
    <span className="relative z-10 ">Explore all products</span>
    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-80 blur-sm shine" />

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
        width: 200%;
        height: 300%;
        top: -100%;
        left: -50%;
        background: linear-gradient(
          -60deg,
          transparent,
          rgba(255, 255, 255, 0.6),
          transparent
        );
        animation: shine 2.5s linear infinite;
        pointer-events: none;
      }
    `}</style>
  </motion.button>
</motion.div>

      {/* background glow */}
      
    <div className="absolute inset-0">
  <div className="absolute bottom-140 md:bottom-80 md:left-70 md:-translate-x-1/5 w-[200px] h-[150px] md:w-[400px] md:h-[300px] bg-red-500/20 blur-[110px] rounded-full" />

  <div className="absolute bottom-80 left-40 md:bottom-50 md:left-150 md:-translate-x-1/3 w-[200px] h-[150px] md:w-[300px] md:h-[300px] bg-cyan-400/20 blur-[120px] rounded-full" />
</div>
    </div>
  );
};

export default Hero;
