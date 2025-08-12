import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import projectsData from "../data/projectsData";

export default function Projects() {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("projFavs") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("projFavs", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out" });
  }, []);

  const toggleFavorite = (id) =>
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <section id="projects" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-20">
        {/* Heading */}
        <h2
          className="text-3xl md:text-4xl font-bold text-black mb-10 pt-4 md:pt-10 text-center"
        >
          <Typewriter
                          words={["Explore My Projects ", "Showcasing My Skills",  "My Creative Works",]}
                          loop={true}
                          cursor
                          typeSpeed={60}
                          deleteSpeed={40}
                          delaySpeed={2000}
                        /> 
        </h2>

        <h2 className="text-xl font-semibold mb-4"
        data-aos="fade-left"
        >
        Total Projects: {projectsData.length}
        </h2>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projectsData.map((proj) => (
            <article
              key={proj.id}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition-shadow duration-300 overflow-hidden"
              data-aos="fade-up"
              data-aos-delay={proj.id * 100}
            >
              {/* Project Image */}
              <div className="relative">
                <img
                  src={proj.images[0]}
                  alt={proj.name}
                  className="w-full h-56 object-cover"
                  loading="lazy"
                />
                <button
                  aria-label={
                    favorites.includes(proj.id) ? "Remove from favorites" : "Add to favorites"
                  }
                  onClick={() => toggleFavorite(proj.id)}
                  className="absolute top-3 right-3 bg-white/90 backdrop-blur rounded-full p-2 shadow hover:scale-110 transition-transform"
                >
                  {favorites.includes(proj.id) ? (
                    <FaHeart className="text-red-500 text-lg" />
                  ) : (
                    <FaRegHeart className="text-gray-600 text-lg" />
                  )}
                </button>
              </div>

              {/* Project Info */}
              <div className="p-5 flex flex-col justify-between h-48">
                <div>
                  <h3 className="text-xl font-semibold mb-2 line-clamp-2">
                    {proj.name}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {proj.shortDesc || "No description available."}
                  </p>
                </div>

                {/* View Details Button */}
                <div className="mt-4 flex justify-center">
                  <Link
                    to={`/projects/${proj.id}`}
                    className="inline-block bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-5 py-2 rounded-lg shadow hover:opacity-90 transition-all"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </article>
          ))}

        </div>
        
      </div>
    </section>
  );
}
