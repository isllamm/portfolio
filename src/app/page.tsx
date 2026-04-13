"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Projects from "@/components/Projects";
import WhatIDoBest from "@/components/WhatIDoBest";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="noise-overlay">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Achievements />
      <Projects />
      <WhatIDoBest />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
