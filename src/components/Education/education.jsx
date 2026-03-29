import React from "react";
import tmslImg from "../../assets/tmslImg.png";
import ancpImg from "../../assets/ancpImg.png";
import ssikImg from "../../assets/ssikImg.png";

export const educationData = [
  {
    id: 0,
    img: tmslImg,
    school: "Techno Main Salt Lake",
    date: " Aug 2023 - Jun 2027",
    grade: "7.34 (Till 5th Semester)",
    desc: "I am currently a third-year B.Tech IT student at TMSL, with a strong academic record, maintaining an YGPA of 7.32 till my 5th semester.",
    degree: "Bachelor of Technology (B.Tech)",
  },
  {
    id: 1,
    img: ancpImg,
    school: "Anugrah Narayan College, Patna",
    date: "2020 - 2022",
    grade: " 81.8%",
    desc: "I completed my higher secondary education at Anugrah Narayan College, Patna, attaining a score of 81.8% in the BSEB XII Board exams.",
    degree: "Senior Secondary (BSEB)",
  },
  {
    id: 2,
    img: ssikImg,
    school: "Shree Sai International School",
    date: " 2010 - 2020",
    grade: "86.4%",
    desc: "I successfully completed my class X board examinations at Shree Sai International School, achieving a commendable score of 86.4% in the CBSE secondary examinations.",
    degree: "CBSE(X)",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">ACADEMIC DETAILS</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
      </div>

      {/* Education TimeLine */}
      <div className="relative">
        {/* vertical line */}
        <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 sm:-translate-x-0 w-1 bg-white h-full"></div>

        {/* Eduaction Entries */}
        {educationData.map((education, index) => (
          <div
            key={education.id}
            className={`flex flex-col sm:flex-row items-center mb-16 ${index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"}`}
          >
            {/* TimeLine Circle */}
            {/* <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 bg-gray-400 border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex justify-center items-center z-10">
              <img
                src={education.img}
                alt={education.school}
                className="w-full h-full object-cover rounded-full"
              />
            </div> */}

            {/* Content section */}
            <div
              className={`w-full sm:max-w-md p-4 sm:p-8 rounded-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] 
                ${index % 2 === 0 ? "sm:ml-0" : "sm:mr-0"}
                sm:ml-44 sm:mr-44 ml-8 transform transition-transform duration-300 hover:scale-105`}
            >
              {/* Flex Container for image and text */}
              <div className="flex items-center space-x-6 mb-4">
                {/* School logo */}
                <img
                  src={education.img}
                  alt={education.school}
                  className="w-16 h-16 object-contain rounded-full flex-shrink-0"
                />

                {/* Degree , School Name, and Date */}
                <div className="flex flex-col justify-between">
                  <h3 className="text-xl sm:text-2xl font-semibold text-white">
                    {education.degree}
                  </h3>
                  <h4 className="text-md sm:text-sm text-gray-300">
                    {education.school}
                  </h4>
                </div>
              </div>

              {/* Date */}
              <p className="text-sm text-gray-500 mt-2">{education.date}</p>
              <p className="mt-4 text-gray-400 font-bold">
                Grade: {education.grade}
              </p>
              <p className="mt-4 text-gray-400">{education.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
