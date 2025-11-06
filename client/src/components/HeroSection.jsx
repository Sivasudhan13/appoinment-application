import React from "react";
import { assets } from "../assets/assets_frontend/assets";

const HeroSection = () => {
  return (
    <section className="bg-blue-600 text-white flex flex-col md:flex-row items-center justify-between rounded-2xl px-6 md:px-[8vw] lg:px-20 py-12 gap-10 overflow-hidden">
      {/* LEFT SECTION */}
      <div className="flex-1 text-center md:text-left space-y-6">
        {/* Headline */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
          Book Appointment <br /> with Trusted Doctors
        </h1>

        {/* Description */}
        <div className="flex flex-col sm:flex-row items-center md:items-start gap-4 text-gray-100">
          <img
            src={assets.group_profiles}
            alt="Doctors group"
            className="w-24 sm:w-32"
          />
          <p className="text-sm md:text-base max-w-md">
            Browse through our extensive list of trusted doctors and schedule
            your appointment with ease and confidence.
          </p>
        </div>

        {/* CTA Button */}
        <button className="bg-white text-blue-600 flex items-center justify-center gap-3 rounded-full px-6 py-3 font-semibold shadow-md hover:bg-blue-100 transition duration-300 w-fit mx-auto md:mx-0">
          <span>Book Appointment</span>
          <img
            src={assets.arrow_icon}
            alt="Arrow Icon"
            className="w-5 h-5 transition-transform group-hover:translate-x-1"
          />
        </button>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex-1 flex justify-center md:justify-end">
        <img
          src={assets.header_img}
          alt="Hero Doctor"
          className="w-full max-w-sm md:max-w-md lg:max-w-lg drop-shadow-2xl"
        />
      </div>
    </section>
  );
};

export default HeroSection;
