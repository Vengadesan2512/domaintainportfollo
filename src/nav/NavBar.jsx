// NavBar.jsx
import React, { useState } from "react";
import { Link } from "react-scroll";
import "../nav/navbar.css";
import assetImg from "../assets/assest";

const NavBar = () => {
  const [activeButton, setActiveButton] = useState("home");
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleClick = (section) => {
    setActiveButton(section);
 
  };
    const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  return (
    <div className="nav-maincontainer">
    <div onClick={toggleSidebar} className="sidevar">
  <div className="toggle">
    <div className={`bars ${isSidebarOpen ? "bar1-rotate" : ""}`}></div>
    <div className={`bars ${isSidebarOpen ? "bar2-hide" : ""}`}></div>
    <div className={`bars ${isSidebarOpen ? "bar3-rotate" : ""}`}></div>
  </div>
</div>

<div className={`sidebar-box ${isSidebarOpen ? "open" : ""}`}>
  <Link to="home" smooth={true} duration={500}>
    <button
      onClick={() => {
        handleClick("home"); // set active button
        toggleSidebar();     // close sidebar
      }}
    >
      Home
    </button>
  </Link>
  <Link to="about" smooth={true} duration={500}>
    <button
      onClick={() => {
        handleClick("about");
        toggleSidebar();
      }}
    >
      About
    </button>
  </Link>
  <Link to="skills" smooth={true} duration={500}>
    <button
      onClick={() => {
        handleClick("skills");
        toggleSidebar();
      }}
    >
      Skills
    </button>
  </Link>
  <Link to="projects" smooth={true} duration={500}>
    <button
      onClick={() => {
        handleClick("projects");
        toggleSidebar();
      }}
    >
      Projects
    </button>
  </Link>
  <Link to="contact" smooth={true} duration={500}>
    <button
      onClick={() => {
        handleClick("contact");
        toggleSidebar();
      }}
    >
      Contact
    </button>
  </Link>
</div>
      <div className="nav-subcontainer">
        <div className="nav-btns">
          <Link to="home" smooth={true} duration={500}>
            <button
              className={activeButton === "home" ? "active" : ""}
              onClick={() => handleClick("home")}
            >
              Home
            </button>
          </Link>
          <Link to="about" smooth={true} duration={500}>
            <button
              className={activeButton === "about" ? "active" : ""}
              onClick={() => handleClick("about")}
            >
              About
            </button>
          </Link>
          <Link to="skills" smooth={true} duration={500}>
            <button
              className={activeButton === "skills" ? "active" : ""}
              onClick={() => handleClick("skills")}
            >
              Skills
            </button>
          </Link>
          <Link to="projects" smooth={true} duration={500}>
            <button
              className={activeButton === "projects" ? "active" : ""}
              onClick={() => handleClick("projects")}
            >
              Projects
            </button>
          </Link>
          <Link to="contact" smooth={true} duration={500}>
            <button
              className={activeButton === "contact" ? "active" : ""}
              onClick={() => handleClick("contact")}
            >
              Contact Me
            </button>
          </Link>
        </div>
      </div>
      <div className="hyperlink">
        <a href="https://www.linkedin.com/in/vgdan25/" target="_blank">
          <img src={assetImg.linkedin} width={30} alt="" />
        </a>
        <a href="https://github.com/Vengadesanofficial" target="_blank">
          <img src={assetImg.git} width={30} alt="" />
        </a>
        <a href="https://leetcode.com/u/venkatFSDDEV/" target="_blank">
          {" "}
          <img src={assetImg.leetcode} width={30} alt="" />
        </a>
      </div>
    </div>
  );
};

export default NavBar;
