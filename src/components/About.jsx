
import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#262B40] flex flex-col md:flex-row items-center justify-center gap-10 px-6 sm:px-10 lg:px-20 py-24"
    >

      {/* About Image */}
      <div className="w-full md:w-1/2 flex justify-center">
      <img
  src="/Images/pic3.jpg"
  alt="About Me"
  className="w-[220px] h-[260px] rounded-[80%] border-[8px] border-[#59B2F4]"
/>
      </div>

      {/* About Content */}
      <div className="w-full md:w-1/2 text-center md:text-left">

        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5">
          ABOUT <span className="text-[#59B2F4]">Me</span>
        </h2>

        <h3 className="text-2xl font-semibold text-white mb-4">
          Frontend Developer
        </h3>

        <p className="text-base sm:text-sm text-white leading-relaxed mb-8">
          I'm a passionate Front-end developer with expertise in HTML,
          CSS, JavaScript, Bootstrap, Tailwind CSS and React. I
          specialize in building responsive, interactive, and scalable
          web applications. From designing elegant layouts to
          integrating powerful APIs, I bring creativity and a sharp
          attention to detail into every project.
        </p>

        <a
          href="#"
          className="inline-block px-8 py-3 bg-[#59B2F4] text-[#191f36] rounded-full text-base font-semibold tracking-wide shadow-lg shadow-blue-500/30 hover:shadow-none transition duration-300"
        >
          Read More
        </a>

      </div>

    </section>
  );
};

export default About;
