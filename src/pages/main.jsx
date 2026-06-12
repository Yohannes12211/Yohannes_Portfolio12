import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
//import App from "./App.jsx";
import About from "./About.jsx";
import Contact from "./Contact.jsx";
import Home from "./Home.jsx";
import Skills from "./Skills.jsx";
import Services from "./Services.jsx";
import Projects from "./Projects.jsx";
import Navbar1 from "./components/Navbar1.jsx";
import Navbar from "./components/Navbar.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Home />
    <About />
    <Projects />
    <Skills />
    <Contact />
    <Services />
    <Navbar1 />
    <Navbar />
  </StrictMode>,
);
