import React, { useEffect } from "react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";

const Education = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const educationData = [
    {
      degree: "B.Sc in Software Engineering",
      institution: "Daffodil International University",
      cgpa: "CGPA: 3.76",
      year: "2026",
      color: "from-indigo-500 to-purple-500",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "B.A.F Shaheen College Kurmitola",
      group: "Science",
      year: "2020",
      color: "from-pink-500 to-orange-500",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600" id="education">
      <div className="max-w-6xl mx-auto px-6">
        {/* Animated Heading */}
        <motion.h2
          className="text-4xl font-extrabold text-center mb-16 pt-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Educational Qualification
        </motion.h2>

        {/* Timeline Style */}
        <div className="relative border-l-4 border-indigo-300">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              data-aos="fade-up"
              className="mb-12 ml-8"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Circle Indicator */}
              <span
                className={`absolute -left-4 flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r ${edu.color} text-white font-bold shadow-lg`}
              >
                {index + 1}
              </span>

              {/* Card */}
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-800">
                  {edu.degree}
                </h3>
                <p className="text-gray-600 font-medium mt-1">
                  {edu.institution}
                </p>
                {edu.cgpa && (
                  <p className="mt-2 text-indigo-500 font-semibold">
                    {edu.cgpa}
                  </p>
                )}
                {edu.group && (
                  <p className="mt-2 text-indigo-500 font-semibold">
                    {edu.group}
                  </p>
                )}
                <p className="text-sm text-gray-400 mt-2">Year: {edu.year}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
