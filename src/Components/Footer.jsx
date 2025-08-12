import React from 'react';
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
const Footer = () => {
    return (
        <div>
             <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-300 py-6">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Left Side */}
        <p className="text-sm">
          © {new Date().getFullYear()} Mehedi Hasan | MERN Stack Developer
        </p>

        {/* Social Icons */}
        <div className="flex space-x-4 text-lg">
          <a
            href="https://github.com/mehedi963"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/mehedi735/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.facebook.com/share/178skjPVpZ/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors"
          >
            <FaFacebook />
          </a>
        </div>
      </div>
    </footer>
        </div>
    );
};

export default Footer;