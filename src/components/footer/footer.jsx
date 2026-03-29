import React from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { BsInstagram } from "react-icons/bs";

const Footer = () => {
  return (
    <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]">
      <div className="container mx-auto text-center">
        <h2 className="text-xl font-semibold text-purple-500">
          Abhi Kumar Srivastava
        </h2>

        {/* social media icons */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          <a
            href="https://github.com/abhisrivastava44"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl text-gray-300 hover:text-purple-500 transition-transform transform hover:scale-110"
          >
            <FaGithub size={24} />
          </a>

          <a
            href="https://x.com/Abhi18092003"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl text-gray-300 hover:text-purple-500 transition-transform transform hover:scale-110"
          >
            <FaXTwitter size={24} />
          </a>

          <a
            href="https://www.linkedin.com/in/abhi-srivastava-1826b9297/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl text-gray-300 hover:text-purple-500 transition-transform transform hover:scale-110"
          >
            <FaLinkedin size={24} />
          </a>

          <a
            href="https://www.instagram.com/abhisrivastava44/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl text-gray-300 hover:text-purple-500 transition-transform transform hover:scale-110"
          >
            <BsInstagram size={24} />
          </a>
        </div>

        {/* CopyRight Text */}
        <p className="text-sm text-gray-400 mt-6">
          © 2025 Tarun Kaushik. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
