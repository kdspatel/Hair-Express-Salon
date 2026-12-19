"use client";

import { motion } from "framer-motion";
import Navbar from "../Navbar/Navbar";
import Background from "../Background/Background";
import HeroImages from "./HeroImages";
import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <section
      className="
        relative
        min-h-screen
        flex
        items-center
        justify-center
        overflow-hidden
        px-4
        py-10
      "
      style={{
        backgroundImage: "url('/bg.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Background />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]" />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="
          relative
          z-10
          w-full
          max-w-6xl
          rounded-[26px]
          bg-[#f8f5f1]/95
          backdrop-blur-md
          border
          border-[#e9ddd2]
          shadow-[0_45px_120px_rgba(0,0,0,.18)]
          px-6
          py-8
          md:px-12
          md:py-10
        "
      >
        <Navbar />

        <div className="mt-12">
          <HeroImages />
        </div>

        <div className="mt-14">
          <HeroContent />
        </div>
      </motion.div>
    </section>
  );
}