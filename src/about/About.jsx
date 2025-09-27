import React from "react";
import "../about/about.css";
import assetImg from "../assets/assest";
import { useScrollAnimate } from "../ScrollAnimation";
const About = () => {
    const [aboutRef, animate] = useScrollAnimate();
  return (
    <div ref={aboutRef} className={`about-maincontainer ${animate ? "animate" : ""}`}>
      <div className="about-subcontainer">
        <div className="about-left">
          <div className="description">
            <h1>About Me:</h1>
            <p>
              I am Vengadesan, a passionate Full Stack Developer from
              Pudukkottai. I specialize in both frontend and backend
              technologies,
              <br /> with hands-on experience in building responsive and
              visually appealing web applications. I am highly skilled in HTML,
              CSS, JavaScript,
              <br /> React, Node.js, Express.js, and MongoDB, with a strong
              focus on creating user-friendly and mobile-optimized applications.
            </p>
          </div>
          <div className="education">
            <p>
              <span>Education </span>: Bachelor's In engineering
            </p>
            <p>
              <span>Passed Out</span>: 2022
            </p>
            <p>
              <span>Course work</span>: Mern Stack Developer at GUVI
            </p>
          </div>
          <h1></h1>
        </div>
        <div className="about-right">
          <img src={assetImg.aboutimg} width={320} alt="" />
        </div>
      </div>
    </div>
  );
};

export default About;
