import React, { useEffect } from "react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import photoUrl from "../assets/me.jpg";
import { Typewriter } from "react-simple-typewriter";

const AboutMe = () => {
  const name = "Mehedi Hasan";
  const title = "MERN Stack Developer";

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section
      className="w-full bg-gradient-to-b from-white via-gray-50 to-white py-20"
      id="about"
    >
      <div className="container mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex justify-center lg:justify-start"
          >
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-3xl shadow-xl overflow-hidden border-4 border-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-[3px] hover:scale-105 transition-transform duration-300">
              <img
                src={photoUrl}
                alt={`${name} portrait`}
                className="object-cover w-full h-full rounded-3xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-4 text-white">
                <div className="font-bold text-lg">{name}</div>
                <div className="text-sm opacity-90">{title}</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Main content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Heading with typewriter */}
            <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 border-b-4 border-indigo-500 inline-block pb-1">
              <Typewriter
                words={["About Me", "Who I Am", "Get to Know Me"]}
                loop={true}
                cursor
                typeSpeed={60}
                deleteSpeed={40}
                delaySpeed={2000}
              />
            </h2>

            <p className="mt-4 text-gray-700 leading-relaxed text-lg">
              Hi — I’m{" "}
              <span className="font-semibold text-indigo-600">{name}</span>! As
              a <span className="font-medium">{title}</span>, I’m passionate
              about building complete web applications from frontend UI to
              backend APIs. My mission is to create seamless, performant, and
              scalable solutions.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              I’m detail-oriented, collaborative, and always eager to learn. I
              believe in clean code, clear communication, and building
              user-friendly applications.
            </p>

            {/* Programming Journey */}
            <div data-aos="fade-up" className="space-y-4 text-lg">
              <h3 className="text-2xl font-semibold text-indigo-600">
                My Programming Journey
              </h3>
              <p className="text-gray-700 leading-relaxed">
                I began with basic HTML & CSS, then progressed to JavaScript
                and full-stack development. Over time, I mastered MongoDB,
                Express, React, and Node.js, delivering end-to-end projects
                from concept to deployment.
              </p>
            </div>

            {/* Work I Enjoy */}
            <div data-aos="fade-up" className="space-y-4 text-lg">
              <h3 className="text-2xl font-semibold text-indigo-600">
                The Kind of Work I Enjoy
              </h3>
              <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
                <li>Full-stack application development</li>
                <li>Building RESTful APIs and integrating with modern UIs</li>
                <li>
                  Optimizing application performance and scalability
                </li>
                <li>Working on real-world problem-solving projects</li>
              </ul>
            </div>

            {/* Activities */}
            <div data-aos="fade-up">
              <h3 className="text-2xl font-semibold text-indigo-600">
                Apart from coding, <br /> some other activities I love!
              </h3>
              <p className="mt-2 text-gray-700 leading-relaxed text-lg">
                I enjoy cycling, exploring new technologies, and reading tech
                blogs. In my downtime, I love photography and playing football
                with friends.
              </p>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-2xl font-semibold text-green-600 mb-4">
                Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  "MongoDB",
                  "Express.js",
                  "React",
                  "Node.js",
                  "JavaScript",
                  "Tailwind CSS",
                  "REST API",
                ].map((skill) => (
                  <motion.span
                    whileHover={{ scale: 1.1 }}
                    key={skill}
                    className="px-4 py-2 rounded-full border border-indigo-200 text-sm bg-indigo-50 font-medium text-black hover:bg-green-500 hover:text-white transition"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium shadow-lg hover:scale-105 transform transition"
              >
                Hire me
              </a>
              <a
                href="/assets/resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3 border border-gray-200 text-md text-black shadow-lg hover:scale-105 transform transition hover:bg-indigo-50"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
