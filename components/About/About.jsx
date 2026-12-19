"use client";

import Image from "next/image";

export default function About() {
  return (
    <section className="bg-[#faf7f3] py-28 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        {/* Left Image */}
        <div className="relative h-[650px] rounded-[40px] overflow-hidden">
          <Image
            src="/images/about.jpg"
            alt="Salon Interior"
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>

        {/* Right Content */}
        <div>
          <p className="uppercase tracking-[6px] text-sm text-[#9c7d63]">
            About Us
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-light leading-tight text-[#42372f]">
            Luxury Beauty
            <br />
            With A Personal Touch
          </h2>

          <p className="mt-8 text-gray-600 leading-9 text-lg">
            At Hair Xpressions Salon, every appointment is designed around you.
            Our experienced stylists combine creativity, precision, and premium
            products to deliver a relaxing beauty experience you will love.
          </p>

          <div className="grid grid-cols-2 gap-8 mt-12">
            <div>
              <h3 className="text-5xl font-light text-[#42372f]">20+</h3>
              <p className="mt-2 uppercase tracking-[3px] text-gray-500 text-sm">
                Years Experience
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-light text-[#42372f]">100%</h3>
              <p className="mt-2 uppercase tracking-[3px] text-gray-500 text-sm">
                Client Focused
              </p>
            </div>
          </div>

          <button
            className="
              mt-14
              px-10
              py-4
              rounded-full
              bg-[#42372f]
              text-white
              uppercase
              tracking-[3px]
              hover:bg-[#5b4d44]
              transition-all
              duration-300
            "
          >
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}