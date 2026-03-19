import React, { useContext } from "react";
import "./About.css";
import { ThemeContext } from "./themeContext";


const About = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={` ${theme === "dark" ? "bg-gray-900 text-white" : "bg-[#f8f7ff] text-gray-800"} min-h-screen`}>

      <div className={`${theme === "dark" ? "bg-gray-800 text-white" : "bg-gradient-to-r from-[#c084fc] to-[#a78bfa] text-white"} py-20 px-6 text-center shadow-lg`}>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          About Our Store
        </h1>
        <p className={`${theme === "dark" ? "text-purple-100" : "text-purple-100"} max-w-2xl mx-auto text-lg`}>
          We bring you the best products at unbeatable prices. Quality, trust,
          and customer satisfaction are at the heart of everything we do.
        </p>
      </div>

      <div className="max-w-6xl mx-auto py-20 px-6">

        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-[#7c3aed]">
            Our Story
          </h2>
          <p className={`${theme === "dark" ? "text-gray-300" : "text-[#5b4b8a]"} text-lg`}>
            Our journey began with a simple idea — make online shopping easy,
            affordable, and enjoyable. What started as a small project has grown
            into a trusted ecommerce platform serving customers everywhere.
          </p>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-[#7c3aed]">
            Our Mission
          </h2>
          <p className="leading-relaxed text-[#5b4b8a] text-lg">
            Our mission is to deliver high-quality products while providing a
            seamless shopping experience. We believe in innovation, transparency,
            and building long-term relationships with our customers.
          </p>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-10 text-[#7c3aed] text-center">
            Why Choose Us?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className={`${theme === "dark" ? "bg-gray-800" : "bg-white/60"} backdrop-blur-lg p-8 rounded-2xl border border-purple-200 shadow-md hover:-translate-y-2 hover:shadow-xl transition duration-300`}>
              <h3 className="font-semibold text-xl mb-4 text-[#4c1d95]">
                Quality Products
              </h3>
              <p className="text-[#5b4b8a]">
                We carefully select every product to ensure top-notch quality.
              </p>
            </div>

            <div className={`${theme === "dark" ? "bg-gray-800" : "bg-white/60"} backdrop-blur-lg p-8 rounded-2xl border border-purple-200 shadow-md hover:-translate-y-2 hover:shadow-xl transition duration-300`}>
              <h3 className="font-semibold text-xl mb-4 text-[#4c1d95]">
                Fast Delivery
              </h3>
              <p className="text-[#5b4b8a]">
                Reliable and quick shipping to get your orders on time.
              </p>
            </div>

            <div className={`${theme === "dark" ? "bg-gray-800" : "bg-white/60"} backdrop-blur-lg p-8 rounded-2xl border border-purple-200 shadow-md hover:-translate-y-2 hover:shadow-xl transition duration-300`}>
              <h3 className="font-semibold text-xl mb-4 text-[#4c1d95]">
                Customer Support
              </h3>
              <p className="text-[#5b4b8a]">
                Friendly support team ready to help you anytime.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
