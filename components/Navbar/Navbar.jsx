"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setOpen(false);
  };


  const menuClass = `
    cursor-pointer
    text-[#554438]
    font-semibold
    hover:text-[#42372f]
    transition-all
    duration-300
    relative
    after:absolute
    after:left-0
    after:-bottom-2
    after:h-[1px]
    after:w-0
    after:bg-[#42372f]
    after:transition-all
    after:duration-300
    hover:after:w-full
  `;


  return (
    <nav
      className="
      relative
      w-full
      mb-14
      px-4
      md:px-10
      pt-8
      "
    >


      {/* Desktop Logo */}

      <div
        className="
        hidden
        md:block
        text-center
        mb-6
        "
      >

        <h1
          className="
          text-5xl
          font-bold
          tracking-[8px]
          text-[#42372f]
          uppercase
          "
        >
          HAIR EXPRESS
        </h1>


        <span
          className="
          block
          text-[12px]
          font-semibold
          tracking-[12px]
          mt-2
          text-[#8a7768]
          uppercase
          "
        >
          SALON
        </span>


      </div>





      {/* Mobile Header */}

      <div
        className="
        md:hidden
        flex
        items-center
        justify-between
        mb-8
        "
      >

        <div>

          <h1
            className="
            text-2xl
            font-bold
            tracking-[4px]
            text-[#42372f]
            uppercase
            "
          >
            HAIR EXPRESS
          </h1>


          <span
            className="
            block
            text-[8px]
            tracking-[8px]
            text-[#8a7768]
            mt-1
            uppercase
            "
          >
            SALON
          </span>

        </div>



        <button
          onClick={() => setOpen(true)}
          className="
          text-[#42372f]
          text-3xl
          z-[100]
          "
        >
          ☰
        </button>


      </div>





      {/* Desktop Menu */}

      <div
        className="
        hidden
        md:flex
        items-center
        justify-center
        gap-12
        text-[13px]
        tracking-[2px]
        uppercase
        "
      >

        <button
          onClick={() => scrollToSection("home")}
          className={menuClass}
        >
          Home
        </button>


        <button
          onClick={() => scrollToSection("services")}
          className={menuClass}
        >
          Services
        </button>


        <button
          onClick={() => scrollToSection("scalp")}
          className={menuClass}
        >
          Scalp Micropigmentation
        </button>


        <button
          onClick={() => scrollToSection("shop")}
          className={menuClass}
        >
          Body Xpressions Shop
        </button>


        <button
          onClick={() => scrollToSection("contact")}
          className={menuClass}
        >
          Contact Us
        </button>


      </div>





      {/* Mobile Popup Menu */}

      {open && (

        <div
          className="
          md:hidden
          fixed
          inset-0
          z-[90]
          flex
          items-center
          justify-center
          "
        >


          {/* Blur Background */}

          <div
            onClick={() => setOpen(false)}
            className="
            absolute
            inset-0
            bg-black/30
            backdrop-blur-lg
            "
          />



          {/* Menu Card */}

          <div
            className="
            relative
            z-10
            w-[85%]
            bg-[#f5f0ea]
            shadow-2xl
            rounded-sm
            py-12
            flex
            flex-col
            items-center
            gap-8
            text-[12px]
            tracking-[2px]
            uppercase
            "
          >


            {/* Close */}

            <button
              onClick={() => setOpen(false)}
              className="
              absolute
              top-3
              right-5
              text-4xl
              text-[#42372f]
              "
            >
              ×
            </button>



            <button
              onClick={() => scrollToSection("home")}
              className={menuClass}
            >
              Home
            </button>


            <button
              onClick={() => scrollToSection("services")}
              className={menuClass}
            >
              Services
            </button>


            <button
              onClick={() => scrollToSection("scalp")}
              className={menuClass}
            >
              Scalp Micropigmentation
            </button>


            <button
              onClick={() => scrollToSection("shop")}
              className={menuClass}
            >
              Body Xpressions Shop
            </button>


            <button
              onClick={() => scrollToSection("contact")}
              className={menuClass}
            >
              Contact Us
            </button>


          </div>


        </div>

      )}


    </nav>
  );
}