import { useState } from "react";
import "./App.css";
import type { ProjectCategory } from "./data";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Capabilities from "./components/Capabilities";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Footer from "./components/Footer";
import DotGrid from "./components/DotGrid";

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  return (
    <div className="app">
      <DotGrid dotColor="#7B7481" dotSpacing={35} dotSize={1.2} animationSpeed={0.8} />
      <Navbar />
      <Home />
      <Capabilities onSelectCategory={setActiveCategory} />
      <Projects activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <Experience />
      <Skills />
      <Certifications />
      <Footer />
    </div>
  );
}
