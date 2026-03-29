import React from "react";
import { TypeAnimation } from "react-type-animation";
import Tilt from "react-parallax-tilt";
import profileImage from "../../assets/MyImage.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw]
      font-sans
      mt-16
      md:mt-24
      lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-8 md:gap-16">
        {/* left side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          {/* Greeting */}
          <h3 className="text-xl sm:text-3xl md:text-4xl font-600 text-white mb-2 leading-tight">
            HELLO, INTRODUCING
          </h3>

          {/* Name */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Abhi Kumar Srivastava
          </h2>

          {/* Skills Heading with Typing Effect */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
            <span className="text-white">I'm an IT graduate who is</span>
            {/* <ReactTypingEffect
              text={["A DREAMER.", "A CODER.", "AN ACHIEVER."]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-[#8245ec]">{cursor}</span>
              )}
            /> */}

            <TypeAnimation
              sequence={["A DREAMER. A CODER. AN ACHIEVER."]}
              speed={50}
              repeat={0}
              className="text-[#8245ec] ml-2"
            />
          </h3>

          {/* About me paragraph */}
          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
            A passionate ML and Web Development enthusiast, With a strong
            command over C++, Java, C, Python, NextJs and TailwindCSS and
            Bootstrap. I thrive as a full-stack web developer, blending
            technical excellence with innovation. My greatest strengths lie in
            communication, leadership, and teamwork, enabling me to drive
            impactful collaborations. A responsible and dynamic professional, I
            am a valuable asset, committed to delivering excellence in every
            endeavor.
          </p>

          {/* Resume Button*/}
          <a
            href="https://drive.google.com/file/d/1uHXSpa7PnSoyCec8MG8pM6Jr_p3TKRtu/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #8245ec, #a855f7)",
              boxShadow: "0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec",
            }}
          >
            Download Resume
          </a>
        </div>

        {/* Right side */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-[2.5rem]"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Abhi Kumar Srivastava"
              className="w-full h-full rounded-[2.5rem] object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
