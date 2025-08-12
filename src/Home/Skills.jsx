import React, { useEffect } from "react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import tailwindCSS from "../assets/icons8-tailwindcss.svg";

// Skill icons
const skillIcons = {
  html: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  css: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  tailwind: tailwindCSS,
  react: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  nodejs: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  express: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  mongodb: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  java: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
};

const skillsData = [
  {
    category: "Frontend",
    color: "from-pink-500 to-orange-500",
    skills: [
      { name: "HTML", icon: skillIcons.html },
      { name: "CSS", icon: skillIcons.css },
      { name: "TailwindCSS", icon: skillIcons.tailwind },
      { name: "React", icon: skillIcons.react },
    ],
  },
  {
    category: "Backend",
    color: "from-indigo-500 to-purple-500",
    skills: [
      { name: "Node.js", icon: skillIcons.nodejs },
      { name: "Express", icon: skillIcons.express },
      { name: "MongoDB", icon: skillIcons.mongodb },
    ],
  },
  {
    category: "Programming Languages",
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "Java", icon: skillIcons.java },
      { name: "Python Basic", icon: skillIcons.python },
    ],
  },
];

const SkillCard = ({ skill }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="flex flex-col items-center space-y-2 p-4 bg-white rounded-xl shadow-md hover:shadow-2xl transition duration-300 border border-gray-100 hover:border-indigo-400"
  >
    <img src={skill.icon} alt={skill.name} className="w-14 h-14" loading="lazy" />
    <p className="text-gray-800 font-semibold">{skill.name}</p>
  </motion.div>
);

const Skills = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="py-20 bg-gradient-to-r from-cyan-100 to-cyan-200" id="skills">
      <div className="max-w-7xl mx-auto px-4">
        {/* Animated Heading */}
        <motion.h2
          className="text-4xl font-extrabold text-center mb-16  bg-clip-text mt-6"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Tools & Technologies
        </motion.h2>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {skillsData.map(({ category, skills, color }, idx) => (
            <motion.div
              key={idx}
              data-aos="fade-up"
              className="rounded-xl shadow-lg p-6 bg-white hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
            >
              {/* Gradient Header */}
              <div
                className={`w-full h-2 rounded-t-xl bg-gradient-to-r ${color} mb-5`}
              ></div>
              <h3 className="text-2xl font-semibold mb-6 text-center text-gray-800">
                {category}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {skills.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
