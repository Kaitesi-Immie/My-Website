import React from 'react';
import { SiGithub, SiLinkedin, SiInstagram, SiThreads, SiWhatsapp } from 'react-icons/si';

const socials = [
  { icon: <SiGithub />, link: 'https://github.com/yourusername' },
  { icon: <SiLinkedin />, link: 'https://linkedin.com/in/yourusername' },
  { icon: <SiInstagram />, link: 'https://instagram.com/yourusername' },
  { icon: <SiThreads />, link: 'https://www.threads.net/yourusername' },
  { icon: <SiWhatsapp />, link: 'https://wa.me/yournumber' },
];

const Socials = () => {
  return (
    <div className="flex justify-center space-x-6 mt-6">
      {socials.map((social, i) => (
        <a 
          key={i} 
          href={social.link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-gray-600 hover:text-blue-600 text-2xl"
        >
          {social.icon}
        </a>
      ))}
    </div>
  );
};

export default Socials;