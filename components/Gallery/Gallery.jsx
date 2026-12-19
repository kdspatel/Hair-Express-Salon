"use client";

import Image from "next/image";
import gallery from "./galleryData";

export default function Gallery() {
  return (
    <section className="py-28 bg-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-20">
          <p className="uppercase tracking-[6px] text-sm text-[#9c7d63]">
            Gallery
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-light tracking-[4px] text-[#42372f]">
            Our Latest Work
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-gray-500 leading-8">
            Explore beautiful transformations and premium salon experiences.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {gallery.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-[30px] group"
            >
              <Image
                src={image}
                alt={`Gallery ${index + 1}`}
                width={600}
                height={800}
                className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}