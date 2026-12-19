"use client";

import Image from "next/image";
import services from "./servicesData";

export default function Services() {
  return (
    <section className="w-full bg-[#faf7f3] py-28 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-20">
          <p className="uppercase tracking-[6px] text-sm text-[#9c7d63]">
            Our Services
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-light tracking-[4px] text-[#42372f]">
            Crafted For Your Beauty
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-gray-500 leading-8 text-base">
            Discover luxurious beauty treatments designed to enhance your
            confidence. From precision haircuts to premium color, skincare,
            styling, and spa experiences, every service is tailored to you.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {services.map((item, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-[32px] bg-white shadow-md hover:shadow-2xl transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-[420px] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-10">
                <h3 className="text-3xl font-light text-[#42372f]">
                  {item.title}
                </h3>

                <p className="mt-5 text-[15px] leading-8 text-gray-500">
                  {item.desc}
                </p>

                <button
                  className="
                    mt-10
                    px-8
                    py-4
                    border
                    border-[#42372f]
                    rounded-full
                    uppercase
                    tracking-[2px]
                    text-sm
                    text-[#42372f]
                    hover:bg-[#42372f]
                    hover:text-white
                    transition-all
                    duration-300
                  "
                >
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}