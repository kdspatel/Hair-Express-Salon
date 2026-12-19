"use client";

import {
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
  FaGoogle,
} from "react-icons/fa6";

export default function FloatingSocial() {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4">
      <a
        href="#"
        className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-md shadow-lg flex items-center justify-center text-[#42372f] hover:bg-[#42372f] hover:text-white transition-all duration-300 hover:scale-110"
      >
        <FaInstagram size={18} />
      </a>

      <a
        href="#"
        className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-md shadow-lg flex items-center justify-center text-[#42372f] hover:bg-[#42372f] hover:text-white transition-all duration-300 hover:scale-110"
      >
        <FaFacebookF size={18} />
      </a>

      <a
        href="#"
        className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-md shadow-lg flex items-center justify-center text-[#42372f] hover:bg-[#42372f] hover:text-white transition-all duration-300 hover:scale-110"
      >
        <FaXTwitter size={18} />
      </a>

      <a
        href="#"
        className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-md shadow-lg flex items-center justify-center text-[#42372f] hover:bg-[#42372f] hover:text-white transition-all duration-300 hover:scale-110"
      >
        <FaGoogle size={18} />
      </a>
    </div>
  );
}