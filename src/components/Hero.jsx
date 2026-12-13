
// import React from "react";

// const About = () => {
//   return (
//     <section
//       id="about"
//       className="container mx-auto min-h-screen bg-[#262B40] flex flex-col md:flex-row items-center justify-center gap-10 px-5 py-20"
//     >
//       {/* About Content */}
//       <div className="w-full md:w-1/2 flex flex-col items-center text-center md:items-start md:text-left">

//         <h3 className="text-xl sm:text-2xl font-semibold text-gray-800">
//           Hi, Myself
//         </h3>

//         <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#59B2F4] mt-2">
//           Adeela
//         </h1>

//         <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold mt-3 text-white">
//           I'm <span className="text-indigo-500">Frontend Developer</span>
//         </h3>

//         <p className="text-base sm:text-lg text-gray-300 leading-relaxed mt-5 max-w-xl">
//           Skilled in HTML, CSS, JavaScript, jQuery, Tailwind CSS and
//           Bootstrap. With a passion for creating user-friendly web
//           experiences, I specialize in crafting polished and dynamic
//           interfaces.
//         </p>

//         {/* Social Media */}
//         <div className="flex items-center gap-4 mt-8">

//           <a href="https://www.facebook.com/" target="_blank" rel="noreferrer"
//             className="w-11 h-11 flex items-center justify-center rounded-full border-2 border-indigo-500 text-indigo-500 text-xl hover:bg-indigo-500 hover:text-white transition">
//             <i className="fa-brands fa-facebook"></i>
//           </a>

//           <a href="https://twitter.com/" target="_blank" rel="noreferrer"
//             className="w-11 h-11 flex items-center justify-center rounded-full border-2 border-indigo-500 text-indigo-500 text-xl hover:bg-indigo-500 hover:text-white transition">
//             <i className="fa-brands fa-square-twitter"></i>
//           </a>

//           <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"
//             className="w-11 h-11 flex items-center justify-center rounded-full border-2 border-indigo-500 text-indigo-500 text-xl hover:bg-indigo-500 hover:text-white transition">
//             <i className="fa-brands fa-instagram"></i>
//           </a>

//           <a href="https://www.linkedin.com/in/adeela-talat-934730316/" target="_blank" rel="noreferrer"
//             className="w-11 h-11 flex items-center justify-center rounded-full border-2 border-indigo-500 text-indigo-500 text-xl hover:bg-indigo-500 hover:text-white transition">
//             <i className="fa-brands fa-linkedin"></i>
//           </a>

//         </div>

//         {/* Download CV */}
//         <a
//           href="/Adeela-CV.pdf"
//           download
//           className="inline-block mt-8 px-8 py-3 bg-indigo-500 text-white rounded-full font-semibold shadow-lg hover:bg-indigo-600 transition"
//         >
//           Download CV
//         </a>

//       </div>

//       {/* Profile Image */}
//       <div className="w-full md:w-1/2 flex justify-center">
//         <img
//           className="w-3/4 max-w-sm md:w-full object-cover object-center rounded-2xl"
//           alt="Adeela"
//           src="/Images/pic3.jpg"
//         />
//       </div>

//     </section>
//   );
// };

// export default About;

import React from "react";

const Hero = () => {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#191f36] flex flex-col md:flex-row items-center justify-between gap-10 px-6 sm:px-10 lg:px-20 py-24 overflow-hidden"
    >

      {/* Left Content */}
      <div className="w-full md:w-1/2 flex flex-col items-center text-center md:items-start md:text-left">

        <h3 className="text-2xl sm:text-3xl font-bold text-white">
          Hi, Myself
        </h3>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#59B2F4] mt-2">
          Adeela
        </h1>

        <h3 className="text-2xl sm:text-3xl font-bold text-white mt-3">
          I'm <span className="text-[#59B2F4]">Frontend Developer</span>
        </h3>

        <p className="text-base sm:text-md text-white leading-relaxed mt-5 max-w-xl">
          Skilled in HTML, CSS, JavaScript, React.js, Tailwind CSS and
          Bootstrap. With a passion for creating user-friendly web
          experiences, I specialize in crafting polished and dynamic
          interfaces.
        </p>

        {/* Social Media */}
        <div className="flex gap-4 mt-8">

          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer"
            className="w-11 h-11 flex items-center justify-center rounded-full border-2 border-[#59B2F4] text-[#59B2F4] text-xl hover:bg-[#59B2F4] hover:text-[#191f36] transition">
            <i className="fa-brands fa-facebook"></i>
          </a>

          <a href="https://twitter.com/" target="_blank" rel="noreferrer"
            className="w-11 h-11 flex items-center justify-center rounded-full border-2 border-[#59B2F4] text-[#59B2F4] text-xl hover:bg-[#59B2F4] hover:text-[#191f36] transition">
            <i className="fa-brands fa-square-twitter"></i>
          </a>

          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"
            className="w-11 h-11 flex items-center justify-center rounded-full border-2 border-[#59B2F4] text-[#59B2F4] text-xl hover:bg-[#59B2F4] hover:text-[#191f36] transition">
            <i className="fa-brands fa-instagram"></i>
          </a>

          <a href="https://www.linkedin.com/in/adeela-talat-9347303168657/" target="_blank" rel="noreferrer"
            className="w-11 h-11 flex items-center justify-center rounded-full border-2 border-[#59B2F4] text-[#59B2F4] text-xl hover:bg-[#59B2F4] hover:text-[#191f36] transition">
            <i className="fa-brands fa-linkedin"></i>
          </a>

        </div>

        {/* Download CV */}
        <a
          href="/Adeela-CV.pdf"
          download
          className="mt-8 px-8 py-3 bg-[#59B2F4] text-[#191f36] rounded-full font-semibold text-lg shadow-lg shadow-blue-500/30 hover:shadow-none transition"
        >
          Download CV
        </a>

      </div>

      {/* Right Image */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-end">
        <img
          src="/Images/pic3.jpg"
          alt="Adeela"
          className="w-3/4 sm:w-2/3 md:w-full max-w-md h-auto rounded-2xl object-cover"
        />
      </div>

    </section>
  );
};

export default Hero;
