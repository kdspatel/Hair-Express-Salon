"use client";

export default function HeroContent() {
  return (
    <div className="text-center mt-8 px-4">
      <span
        className="
          inline-block
          text-[11px]
          uppercase
          tracking-[5px]
          text-[#9d7c63]
          mb-4
        "
      >
        Luxury Salon Experience
      </span>

      <h2
        className="
          text-3xl
          sm:text-5xl
          md:text-6xl
          font-light
          tracking-[4px]
          md:tracking-[8px]
          leading-tight
          text-[#42372f]
          uppercase
        "
      >
        Beauty Beyond Style
      </h2>

      <p
        className="
          mt-6
          mx-auto
          max-w-2xl
          text-sm
          sm:text-base
          leading-8
          text-gray-600
        "
      >
        Experience premium haircuts, luxury color treatments, skincare,
        and beauty services designed to bring out your confidence and style.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          className="
            px-8
            py-3
            bg-[#42372f]
            text-white
            uppercase
            tracking-[3px]
            rounded-full
            hover:bg-[#5a4b41]
            transition-all
            duration-300
          "
        >
          Book Appointment
        </button>

        <button
          className="
            px-8
            py-3
            border
            border-[#42372f]
            text-[#42372f]
            uppercase
            tracking-[3px]
            rounded-full
            hover:bg-[#42372f]
            hover:text-white
            transition-all
            duration-300
          "
        >
          View Services
        </button>
      </div>

      {/* Trust Section */}
      <div className="mt-10 flex flex-wrap justify-center gap-8 text-center">
        <div>
          <h3 className="text-2xl font-light text-[#42372f]">20+</h3>
          <p className="text-xs uppercase tracking-[3px] text-gray-500">
            Years Experience
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-light text-[#42372f]">★★★★★</h3>
          <p className="text-xs uppercase tracking-[3px] text-gray-500">
            4.9 Client Rating
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-light text-[#42372f]">5000+</h3>
          <p className="text-xs uppercase tracking-[3px] text-gray-500">
            Happy Clients
          </p>
        </div>
      </div>
    </div>
  );
}