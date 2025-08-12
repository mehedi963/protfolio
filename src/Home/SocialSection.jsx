import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';

const SocialSection = () => {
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
      name: 'Facebook',
      icon: <FaFacebook size={24} />,
      url: 'https://www.facebook.com/share/178skjPVpZ/',
      gradient: 'from-blue-600 to-blue-800'
    },
    {
      name: 'Twitter',
      icon: <FaTwitter size={24} />,
      url: 'https://twitter.com/yourname',
      gradient: 'from-sky-400 to-sky-600'
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-blue-100 via-green-100 to-green-200 text-center">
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
  );
};

export default SocialSection;
