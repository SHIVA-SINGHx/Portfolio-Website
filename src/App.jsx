import React, { useState, useEffect } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

// import backdropImage from "./assets/dark-knight-backdrop.jpg";
import backdropImage2 from "./assets/batman.jpg";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ResumeModal from "./components/ResumeModal";
import { PixelPetCursor } from "./components/PixelPetCursor";

const ParallaxBackdrop = ({ isDark }) => {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 28,
    restDelta: 0.001,
  });
  const y = useTransform(smoothProgress, [0, 1], [0, 240]);
  const scale = useTransform(smoothProgress, [0, 1], [1.02, 1.14]);

  return (
    <motion.div
      aria-hidden="true"
      className="portfolio-image-backdrop"
      style={{
        y: shouldReduceMotion ? 0 : y,
        scale: shouldReduceMotion ? 1 : scale,
        opacity: isDark ? 0.95 : 0.14,
        backgroundImage: `linear-gradient(180deg, rgba(5, 7, 10, 0.04), rgba(5, 7, 10, 0.45) 58%, rgba(5, 7, 10, 0.8)), url("${backdropImage2}")`,
      }}
    />
  );
};

const App = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved !== null ? saved === "dark" : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      root.classList.remove("light");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <div
      className={`portfolio-shell min-h-screen transition-colors duration-300 font-sans ${
        isDark ? "text-zinc-100" : "text-zinc-900"
      }`}
    >
      <ParallaxBackdrop isDark={isDark} />

      {/* Interactive Pixel Pet Companion / Micro Tracker */}
      <PixelPetCursor />

      {/* Fixed Navigation with Theme Toggle */}
      <Navigation
        onOpenResume={() => setIsResumeOpen(true)}
        isDark={isDark}
        toggleTheme={toggleTheme}
      />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenResume={() => setIsResumeOpen(true)} isDark={isDark} />
        <Experience />
        <Projects />
        <Skills />
        <Blog />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
};

export default App;