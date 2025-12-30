import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";
import ContactMe from "./pages/ContactMe";
import Certificates from "./pages/Certificates";
import "./theme.css"; // new: theme styles

function App() {
  // theme: "light" or "dark"
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  // Set forest road background on component mount
  useEffect(() => {
    // Set the background image for the body element
    document.body.style.background = "url('/forest-road-bg.jpg') center center/cover no-repeat fixed";
    document.body.style.backgroundAttachment = "fixed";
    
    // Cleanup function to reset background if component unmounts
    return () => {
      document.body.style.background = "";
    };
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    // root wrapper gets class "app light" or "app dark"
    <div className={`app ${theme}`}>
      {/* compact icon-only theme toggle */}
      <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
        {theme === "light" ? "🌙" : "☀️"}
      </button>

      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact-me" element={<ContactMe />} />
          <Route path="/certificates" element={<Certificates />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;