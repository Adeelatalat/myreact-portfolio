
import React from "react";

const Portfolio = () => {
  const projects = [
    {
      image: "/Images/pj1.png",
      title: "Web Design",
      description: "Creative and responsive website design."
    },
    {
      image: "/Images/pj2.png",
      title: "Web Design",
      description: "Modern website with attractive layouts."
    },
    {
      image: "/Images/pj3.jpg",
      title: "Web Design",
      description: "Professional and user-friendly web design."
    },
    {
      image: "/Images/pj4.jpg",
      title: "Web Design",
      description: "Responsive website for all devices."
    },
    {
      image: "/Images/pj5.jpg",
      title: "Web Design",
      description: "Beautiful and modern frontend development."
    },
    {
      image: "/Images/pj6.avif",
      title: "Web Design",
      description: "Interactive and creative web applications."
    }
  ];

  return (
    <section
      id="portfolio"
      className="min-h-screen bg-[#262B40] px-6 sm:px-10 lg:px-20 py-24"
    >

      {/* Heading */}
      <h2 className="text-4xl sm:text-5xl font-bold text-center text-white mb-12">
        Latest <span className="text-[#59B2F4]">Projects</span>
      </h2>

      {/* Portfolio Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {projects.map((project, index) => (
          <div
            key={index}
            className="relative rounded-2xl overflow-hidden shadow-lg shadow-black/30 group cursor-pointer"
          >

            {/* Project Image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-64 sm:h-72 object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"
            />

            {/* Hover Layer */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#59B2F4] via-[#59B2F4]/80 to-transparent flex flex-col items-center justify-center text-center px-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">

              <h4 className="text-3xl font-bold text-white mb-3">
                {project.title}
              </h4>

              <p className="text-base text-white mb-5">
                {project.description}
              </p>

              <a
                href={project.image}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#262B40] text-xl hover:scale-110 transition"
                aria-label={`View ${project.title} image`}
              >
                <i className="fa-solid fa-up-right-from-square"></i>
              </a>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Portfolio;
