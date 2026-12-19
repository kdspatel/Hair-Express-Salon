"use client";

import Image from "next/image";

export default function CTA() {
  return (
    <section className="relative h-[550px] overflow-hidden">
      {/* Background Image */}
      <Image
  src="/images/CTA.jpeg"
  alt="Salon"
  fill
  className="object-cover scale-110 blur-[2px]"
/>

<div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <div className="text-center text-white max-w-3xl">
          <p className="uppercase tracking-[6px] text-sm text-[#e8d3c2]">
            Book Your Visit
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-light leading-tight">
            Experience Luxury Beauty
            <br />
            Like Never Before
          </h2>

          <p className="mt-8 text-lg text-gray-200 leading-8">
            Let our expert stylists create a look you will love. Schedule your
            appointment today and enjoy a premium salon experience.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">
            <button className="px-10 py-4 rounded-full bg-white text-[#42372f] uppercase tracking-[3px] hover:bg-[#f2ece7] transition">
              Book Appointment
            </button>

            <button className="px-10 py-4 rounded-full border border-white uppercase tracking-[3px] hover:bg-white hover:text-[#42372f] transition">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}