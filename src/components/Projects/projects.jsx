import React, { useState } from "react";
import { FaGithub } from "react-icons/fa";

const projectData = [
  {
    id: 0,
    title: "CivicFlow",
    description:
      "CivicFlow is a full-stack crowdsourced civic issue reporting platform where citizens can report local problems like potholes, garbage, and water leakage. Built with React, Node.js, MongoDB, and Socket.io, it features dual AI analysis using Gemini and Groq LLaMA to automatically assess severity, prioritize issues, and route them to the correct government department. Includes real-time updates, Cloudinary image uploads, JWT authentication, an admin dashboard with live analytics, and a public issue tracking system.",
    image: "/images/civicflow-preview.png",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Vite",
      "MERN Stack",
      "JWT Authentication",
      "Socket.io",
      "Cloudinary",
      "REST API",
      "AI Integration",
      "Groq AI",
      "Google Gemini",
    ],
    github: "https://github.com/abhisrivastava44/civicflow",
    webapp: "https://civicflow-psi.vercel.app/",
  },

  {
    id: 1,
    title: "GenAI Career Coach",
    description:
      "A full-stack MERN application serving as an AI-powered Career Coach. Built with MongoDB, Express, React, and Node.js, this platform leverages generative AI to provide intelligent resume parsing, personalized career guidance, and interactive mock technical interviews, helping developers and job seekers prepare effectively for their next role.",
    image: "/images/mern-genai-career-coach-preview.png",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Groq API (LLaMA 3.3)",
      "Puppeteer",
      "Resend",
      "SCSS",
      "JWT",
      "Context API",
    ],
    github: "https://github.com/abhisrivastava44/mern-genai-career-coach",
    webapp: "https://mern-genai-career-coach.vercel.app",
  },
  {
    id: 2,
    title: "Airbnd-Booking-Engine",
    description:
      "A full-stack Airbnb clone backend powered by Node.js, Express, and MongoDB. Features secure user authentication, session management, and image uploads via Multer. Uses EJS and Tailwind CSS for dynamic server-side rendering of property listings. A complete booking architecture showcasing modern routing and scalable database modeling.",
    image: "/images/airbnb-preview.png",
    tags: ["Node.js", "Express.js", "MongoDB", "EJS", "Tailwind CSS", "Multer"],
    github: "https://github.com/abhisrivastava44/airbnb-booking-engine",
    webapp: "https://airbnb-booking-engine.onrender.com",
  },
  {
    id: 3,
    title: "Todo FullStack Web App",
    description:
      "A full-stack Todo application built with the MERN stack (MongoDB, Express, React, Node). Features a clean, responsive UI built with Tailwind CSS, real-time state management using React Context API, and a RESTful backend for managing tasks. Easily create, filter, and delete tasks.",
    image: "/images/todo-preview.png",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Vite",
      "Context API",
    ],
    github: "https://github.com/abhisrivastava44/Todo-FullStack-Web-App",
    webapp: "https://todo-full-stack-web-app-black.vercel.app",
  },
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };
  return (
    <section
      id="projects"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans relative"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">MY PROJECTS</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
      </div>

      {/* Project Grid */}
      <div className="grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projectData.map((project) => (
          <div
            key={project.id}
            onClick={() => handleOpenModal(project)}
            className="border border-white bg-gray-900 backdrop-blur-md
              rounded-2xl shadow-2xl overflow-hidden cursor-pointer
              hover:shadow-purple-500/50 hover:-translate-y-2
              transition-transform duration-300"
          >
            <div className="p-4">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover rounded-xl"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                {project.title}
              </h3>
              <p className="text-gray-500 mb-4 pt-4 line-clamp-3">
                {project.description}
              </p>
              <div className="mb-4">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1 mr-2 mb-2"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Container */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4">
          <div className="bg-gray-900 rounded-xl shadow-2xl lg:w-full w-[90%] max-w-3xl overflow-hidden relative">
            <div className="flex justify-end p-4">
              <button
                onClick={handleCloseModal}
                className="text-white text-3xl font-bold hover:text-purple-500"
              >
                &times;
              </button>
            </div>
            <div className="flex flex-col">
              <div className="w-full flex justify-center bg-gray-900 px-4">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="lg:w-full w-[95%] max-h-[300px] object-contain rounded-xl shadow-2xl"
                />
              </div>
              <div className="lg:p-8 p-6 ">
                <h3 className="lg:text-3xl font-bold text-white mb-4 text-md">
                  {selectedProject.title}
                </h3>
                <p className="text-gray-400 mb-6 lg:text-base text-xs">
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={selectedProject.github}
                    target={"_blank"}
                    rel="noopeneer noreferrer"
                    className="w-1/2 bg-gray-800 hover:bg-purple-800 text-gray-400 lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center"
                  >
                    View Code
                  </a>

                  <a
                    href={selectedProject.webapp}
                    target={"_blank"}
                    rel="noopeneer noreferrer"
                    className="w-1/2 bg-purple-600 hover:bg-purple-800 text-gray-400 lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center"
                  >
                    View Live
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
