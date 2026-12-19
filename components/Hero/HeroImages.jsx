"use client";

export default function HeroImages() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">

      {/* Left */}
      <div className="overflow-hidden rounded-2xl shadow-lg">
        <img
          src="/images/hero1.jpg"
          alt=""
          className="
            w-full
            h-[320px]
            object-cover
            duration-700
            hover:scale-110
          "
        />
      </div>

      {/* Center */}
      <div className="-mt-8 overflow-hidden rounded-2xl shadow-2xl">
        <img
          src="/images/hero2.jpeg"
          alt=""
          className="
            w-full
            h-[430px]
            object-cover
            duration-700
            hover:scale-110
          "
        />
      </div>

      {/* Right */}
      <div className="overflow-hidden rounded-2xl shadow-lg">
        <img
          src="/images/hero3.jpg"
          alt=""
          className="
            w-full
            h-[320px]
            object-cover
            duration-700
            hover:scale-110
          "
        />
      </div>

    </div>
  );
}