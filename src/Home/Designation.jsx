import React from 'react';
import { motion } from 'framer-motion'
import resumePdf from "../assets/MEHEDI HASAN_Resume.pdf";
import heroImage from '../assets/hero.jpg';
import me from '../assets/me.jpg'

const Designation = () => {
    return (
        <section className='  text-white overflow-hidden'>
            <div
            className="relative flex flex-col md:flex-row items-center justify-around min-h-screen px-6 md:px-20 text-white overflow-hidden"
            style={{
                backgroundImage: `url(${heroImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 z-0"></div>

            {/* Left text content */}
            <div className="md:w-1/2 space-y-6 z-10 text-center md:text-left">
                <h1 className="text-5xl font-bold">Mehedi Hasan</h1>
                <h2 className="text-2xl font-semibold text-indigo-300">
                    MERN Stack Developer
                </h2>

                <p className="text-gray-200 leading-relaxed">
                    Creating seamless web solutions with the power of the MERN stack. <br />
                    Building scalable, robust, and user-friendly web applications using MongoDB, Express, React, and Node.js.
                </p>

                {/* Resume button */}
                <a
                    href={resumePdf}
                    download
                    className="inline-block px-6 py-3 bg-green-400 hover:bg-green-500 rounded-md text-black font-semibold transition"
                    aria-label="Download Resume"
                >
                    Download Resume
                </a>

                
            </div> 

            
             {/* Left: Photo */}
                      <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-5 flex justify-center lg:justify-start"
                      >
                        <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-3xl shadow-xl overflow-hidden ring-2 ring-indigo-100 hover:scale-105 transition-transform duration-300">
                          <img src={me} alt={`${name} portrait`} className="object-cover w-full h-full" />
                          
                        </div>
                      </motion.div>
                 
        </div>

        </section>
    );
};

export default Designation;



















{/* Background animated circles */}
            {/* <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
                <svg
                    className="w-full h-full"
                    viewBox="0 0 800 600"
                    preserveAspectRatio="xMidYMid meet"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <circle
                        cx="150"
                        cy="300"
                        r="80"
                        fill="rgba(255,255,255,0.08)"
                        className="animate-pulse"
                    />
                    <circle
                        cx="650"
                        cy="200"
                        r="120"
                        fill="rgba(255,255,255,0.06)"
                        className="animate-ping"
                    />
                    <circle
                        cx="400"
                        cy="500"
                        r="100"
                        fill="rgba(255,255,255,0.07)"
                        className="animate-pulse delay-1000"
                    />
                </svg>
            </div> */}