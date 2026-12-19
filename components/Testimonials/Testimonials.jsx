"use client";

import testimonials from "./testimonialsData";

export default function Testimonials() {
  return (
    <section className="py-28 bg-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-20">
          <p className="uppercase tracking-[6px] text-sm text-[#9c7d63]">
            Testimonials
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-light tracking-[4px] text-[#42372f]">
            Loved By Our Clients
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-gray-500 leading-8">
            Every appointment is designed to provide exceptional beauty,
            comfort, and confidence. Here's what our clients say.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-[#faf7f3] rounded-[32px] p-10 shadow-md hover:shadow-2xl transition-all duration-500 text-center"
            >
              {/* Stars */}
              <div className="text-yellow-500 text-2xl mb-6">
                ★★★★★
              </div>

              {/* Review */}
              <p className="text-gray-600 leading-8 italic">
                "{item.review}"
              </p>

              {/* Client Name */}
              <h3 className="mt-8 text-2xl font-light text-[#42372f]">
                {item.name}
              </h3>

              {/* Client Role */}
              <p className="uppercase tracking-[3px] text-xs text-gray-500 mt-2">
                {item.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}