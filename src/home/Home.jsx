import React, { useEffect, useRef, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import "../home/home.css";
import assetImg from "../assets/assest";
const Home = () => {
    const homeRef = useRef(null); // reference to main container
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(false);   // reset animation
          setTimeout(() => setAnimate(true), 50); // re-add to trigger again
        }
      },
      { threshold: 0.5 } // 50% of section visible
    );

    if (homeRef.current) observer.observe(homeRef.current);

    return () => {
      if (homeRef.current) observer.unobserve(homeRef.current);
    };
  }, []);
  return (
    <div ref={homeRef} className={`home-maincontainer ${animate ? "animate" : ""}`}>
      <div className="home-subcontainer">
        <div className="home-left">
          <h1>Welcome,Iam Vengadesan</h1>
          <div className="hometypo">
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "Front End Developer",
                2000,
                "Backend Developer",
                2000,
                "Web Designer",
                2000,
                "API Specialist",
                2000,
              ]}
              wrapper="h2"
              cursor={true}
              repeat={Infinity}
              className="home-typing"
            />
          </div>
          <h3>Ready to bring your ideas into Reality</h3>
          <div className="hl-btns">
         <a href={assetImg.resume} download><button >Resume </button></a>
          </div>

        </div>
        <div className="home-right">
          <img src={assetImg.home} width={350} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Home;
