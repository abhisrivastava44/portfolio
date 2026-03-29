import React from "react";
import Navbar from "./components/navbar/navbar";
import About from "./components/about/about";
import Skills from "./components/skills/skills";
import Experience from "./components/experience/experience";
import Projects from "./components/Projects/projects";
import Education from "./components/Education/education";
import Contact from "./components/contact/contact";
import Footer from "./components/footer/footer";
import BlurBlob from "./blurBlob";

function App() {
  return (
    <div className="bg-[#050414]">
      <BlurBlob
        position={{ top: "35%", left: "20%" }}
        size={{ width: "30%", height: "40%" }}
      ></BlurBlob>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      <div className="relative pt-20">
        <Navbar></Navbar>
        <About></About>
        <Skills></Skills>
        <Projects></Projects>
        <Education></Education>
        <Contact></Contact>
        <Footer></Footer>
      </div>
    </div>
  );
}

export default App;
