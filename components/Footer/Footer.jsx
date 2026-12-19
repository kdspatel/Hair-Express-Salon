"use client";

import {
  FaInstagram,
  FaFacebookF,
  FaGoogle,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#1f1a17] text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14">
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-light tracking-[4px]">
              Hair Xpressions Salon
            </h2>

            <p className="mt-6 text-gray-400 leading-8">
              Discover premium salon services designed to make every visit a
              luxurious experience. Beauty, confidence, and elegance come
              together with every appointment.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="uppercase tracking-[4px] text-sm mb-6">Services</h3>

            <ul className="space-y-4 text-gray-400">
              <li className="hover:text-white transition cursor-pointer">
                Haircuts
              </li>

              <li className="hover:text-white transition cursor-pointer">
                Hair Coloring
              </li>

              <li className="hover:text-white transition cursor-pointer">
                Hair Styling
              </li>

              <li className="hover:text-white transition cursor-pointer">
                Facial Treatments
              </li>

              <li className="hover:text-white transition cursor-pointer">
                Beauty & Spa
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="uppercase tracking-[4px] text-sm mb-6">Contact</h3>

            <div className="space-y-4 text-gray-400">
              <p>(555) 123-4567</p>
              <p>info@hairxpressionssalon.com</p>
              <p>123 Main Street</p>
              <p>New York, NY</p>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="uppercase tracking-[4px] text-sm mb-6">
              Opening Hours
            </h3>

            <div className="space-y-4 text-gray-400">
              <p>Monday – Friday</p>
              <p>9:00 AM – 7:00 PM</p>

              <p className="pt-3">Saturday</p>
              <p>9:00 AM – 5:00 PM</p>

              <p className="pt-3">Sunday : Closed</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/10 flex justify-center items-center">
          <p className="text-gray-500 text-sm text-center">
            © 2025 Hair Xpressions Salon. All Rights Reserved.
          </p>
        </div>
        
      </div>
    </footer>
  );
}
