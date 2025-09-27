import About from "./about/About";
import "./App.css";
import Contact from "./contact/Contact";
import Footer from "./footer/Footer";
import Home from "./home/Home";
import NavBar from "./nav/NavBar";
import Project from "./project/Project";
import Skill from "./skills/Skill";
import { Element } from "react-scroll";

function App() {
  return (
    <>
      <NavBar />
      <div>
      <Element name="home"><Home /></Element>
        <Element name="about"><About /></Element>
        <Element name="skills"><Skill /></Element>
        <Element name="projects"><Project /></Element>
        <Element name="contact"><Contact /></Element>
      </div>
      <Footer/>
    </>
  );
}

export default App;
