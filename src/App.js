import React, { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  // Dynamic navbar brand text
  const [currentSection, setCurrentSection] = useState("Eduard King Anterola");
  const sectionsRef = useRef({});

  const sectionTitles = {
    about: "About Me",
    portfolio: "My Projects",
    contact: "Contact Me"
  };

  // Random background color state for Portfolio section
  const [portfolioBg, setPortfolioBg] = useState("");

  const changeBackground = () => {
    const hue = Math.floor(Math.random() * 360);
    const randomColor = `hsl(${hue}, 70%, 85%)`;
    setPortfolioBg(randomColor);
  };

  const resetBackground = () => {
    setPortfolioBg("");
  };

   const handleSubmit = (event) => {
    event.preventDefault();
    alert("Thank you for contacting me! I will get back to you soon.");
  };

  // Observe section in viewport for dynamic navbar text
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setCurrentSection(sectionTitles[id] || "Eduard King Anterola");
          }
        });
      },
      { threshold: 0.6 }
    );

    Object.keys(sectionTitles).forEach((id) => {
      if (sectionsRef.current[id]) {
        observer.observe(sectionsRef.current[id]);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar brandText={currentSection} />

      <div ref={(el) => (sectionsRef.current.about = el)} id="about">
        <About />
      </div>

      <div ref={(el) => (sectionsRef.current.portfolio = el)} id="portfolio">
        <Portfolio
          bgColor={portfolioBg}
          changeBackground={changeBackground}
          resetBackground={resetBackground}
        />
      </div>

      <div ref={(el) => (sectionsRef.current.contact = el)} id="contact">
        <Contact handleSubmit={handleSubmit}/>
      </div>

      <Footer />

      {/* Scroll-to-top button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="btn btn-primary position-fixed bottom-0 end-0 m-4"
      >
        ↑
      </button>
    </>
  );
}

export default App;
