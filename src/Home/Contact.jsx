import React from 'react';
import { useEffect } from "react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';
const Contact = () => {
    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    const contactDetails = [
        {
            icon: <Mail size={28} />,
            title: "Email",
            value: "mehedimeraj434@gmail.com",
            link: "mailto:mehedi@example.com",
            color: "from-indigo-500 to-purple-500",
        },
        {
            icon: <Phone size={28} />,
            title: "Phone",
            value: "+8801928199138",
            link: "tel:+8801928199138",
            color: "from-green-500 to-emerald-500",
        },
        {
            icon: <MessageCircle size={28} />,
            title: "WhatsApp",
            value: "+8801928199138",
            link: "https://wa.me/8801928199138",
            color: "from-teal-500 to-cyan-500",
        },
    ];





    const socialLinks = [
        {
          name: 'GitHub',
          icon: <FaGithub size={24} />,
          url: 'https://github.com/mehedi963',
          gradient: 'from-gray-700 to-gray-900'
        },
        {
          name: 'LinkedIn',
          icon: <FaLinkedin size={24} />,
          url: 'https://www.linkedin.com/in/mehedi735/',
          gradient: 'from-blue-500 to-blue-700'
        },
        {
          name: 'Twitter',
          icon: <FaTwitter size={24} />,
          url: 'https://twitter.com/yourname',
          gradient: 'from-sky-400 to-sky-600'
        },
        {
          name: 'Facebook',
          icon: <FaFacebook size={24} />,
          url: 'https://www.facebook.com/share/178skjPVpZ/',
          gradient: 'from-blue-600 to-blue-800'
        },
      ];


    return (
        <div>
            <section className="py-20 bg-gradient-to-r from-cyan-100 to-cyan-200" id="contact">
                <div className="max-w-6xl mx-auto px-6">
                    {/* Animated Heading */}
                    <motion.h2
                        className="text-4xl font-extrabold text-center mb-16 bg-clip-text pt-6"
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        Contact Information
                    </motion.h2>

                    {/* Cards */}
                    <div className="grid md:grid-cols-3 gap-8 ">
                        {contactDetails.map((item, index) => (
                            <motion.a
                                href={item.link}
                                key={index}
                                data-aos="fade-up"
                                className={`flex flex-col items-center justify-center p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:bg-gray-100 bg-white border border-gray-100 cursor-pointer transition-transform duration-300  hover:-translate-y-2`}
                                whileHover={{ scale: 1.05 }}
                            >
                                {/* Icon with gradient circle */}
                                <div
                                    className={`w-16 h-16 rounded-full flex items-center justify-center text-white mb-4 shadow-md bg-gradient-to-r ${item.color}`}
                                >
                                    {item.icon}
                                </div>
                                <h3 className="text-lg font-bold text-gray-800">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 mt-2">{item.value}</p>
                                <p className="text-gray-600 mt-2">{}</p>
                            </motion.a>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 bg-gradient-to-b from-blue-100 via-green-100 to-green-200 text-center pt-4">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Social Media Links</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {socialLinks.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-3 px-8 py-4 rounded-full text-white font-semibold text-lg shadow-lg bg-gradient-to-r ${link.gradient} hover:scale-105 transition transform`}
          >
            {link.icon}
            {link.name}
          </a>
        ))}
      </div>
    </section>
        </div>
    );
};

export default Contact;