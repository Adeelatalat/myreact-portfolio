
import React from "react";

const Services = () => {
  return (
    <section
      id="services"
      className="min-h-screen bg-[#191f36] px-6 sm:px-10 lg:px-20 py-24"
    >

      {/* Section Heading */}
      <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-14">
        My <span className="text-[#59B2F4]">Services</span>
      </h2>

      {/* Services Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {/* Service 1 */}
        <div className="bg-[#262B40] p-8 rounded-3xl text-center border-2 border-transparent hover:border-[#59B2F4] hover:scale-105 transition duration-300">

          <i className="fa-solid fa-code text-5xl text-[#59B2F4]"></i>

          <h3 className="text-2xl font-bold text-white mt-5 mb-4">
            Landing Page Creation
          </h3>

          <p className="text-base text-gray-300 leading-relaxed mb-8">
            Design responsive and high-converting landing pages that
            attract users and drive results across all devices.
          </p>

          <a
            href="#"
            className="inline-block px-8 py-3 bg-[#59B2F4] text-[#191f36] rounded-full font-semibold hover:shadow-lg hover:shadow-blue-400/30 transition"
          >
            Read More
          </a>

        </div>

        {/* Service 2 */}
        <div className="bg-[#262B40] p-8 rounded-3xl text-center border-2 border-transparent hover:border-[#59B2F4] hover:scale-105 transition duration-300">

          <i className="fa-brands fa-web-awesome text-5xl text-[#59B2F4]"></i>

          <h3 className="text-2xl font-bold text-white mt-5 mb-4">
            Personal Portfolio
          </h3>

          <p className="text-base text-gray-300 leading-relaxed mb-8">
            Build clean and responsive personal portfolio websites
            that showcase your skills, projects, and professional
            profile effectively.
          </p>

          <a
            href="#"
            className="inline-block px-8 py-3 bg-[#59B2F4] text-[#191f36] rounded-full font-semibold hover:shadow-lg hover:shadow-blue-400/30 transition"
          >
            Read More
          </a>

        </div>

        {/* Service 3 */}
        <div className="bg-[#262B40] p-8 rounded-3xl text-center border-2 border-transparent hover:border-[#59B2F4] hover:scale-105 transition duration-300">

          <i className="fa-solid fa-code-branch text-5xl text-[#59B2F4]"></i>

          <h3 className="text-2xl font-bold text-white mt-5 mb-4">
            Bootstrap Customization
          </h3>

          <p className="text-base text-gray-300 leading-relaxed mb-8">
            Customize Bootstrap to create unique, modern, and visually
            appealing designs that stand out from default templates.
          </p>

          <a
            href="#"
            className="inline-block px-8 py-3 bg-[#59B2F4] text-[#191f36] rounded-full font-semibold hover:shadow-lg hover:shadow-blue-400/30 transition"
          >
            Read More
          </a>

        </div>

      </div>
    </section>
  );
};

export default Services;
