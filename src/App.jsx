import { useState } from "react";
import Loader from "./components/Loader";
import CircuitBackground from "./components/CircuitBackground";
import CursorTrail from "./components/CursorTrail";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative min-h-screen bg-void">
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <CircuitBackground />
      <CursorTrail />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
