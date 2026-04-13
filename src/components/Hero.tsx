"use client";

import { motion } from "framer-motion";
import {
  HiOutlineArrowDown,
  HiOutlineEnvelope,
  HiOutlineDocumentArrowDown,
} from "react-icons/hi2";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg" />

      {/* Gradient orbs */}
      <div
        className="absolute top-1/4 -left-32 w-96 h-96 rounded-full blur-[128px] opacity-30"
        style={{ background: "var(--gradient-start)" }}
      />
      <div
        className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full blur-[128px] opacity-20"
        style={{ background: "var(--gradient-end)" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
          style={{
            backgroundColor: "var(--accent-soft)",
            color: "var(--accent)",
            border: "1px solid var(--accent-glow)",
          }}
        >
          <span className="relative flex h-2 w-2">
            <span
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{ backgroundColor: "var(--accent)" }}
            />
            <span
              className="relative inline-flex rounded-full h-2 w-2"
              style={{ backgroundColor: "var(--accent)" }}
            />
          </span>
          Available for opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold font-[family-name:var(--font-poppins)] tracking-tight leading-[1.1]"
        >
          <span style={{ color: "var(--text-primary)" }}>Islam</span>{" "}
          <span className="gradient-text">Essam</span>
        </motion.h1>

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-xl md:text-2xl font-medium"
          style={{ color: "var(--text-secondary)" }}
        >
          Android Software Engineer
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-4 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          style={{ color: "var(--text-tertiary)" }}
        >
          Building scalable, high-performance Android applications with modern
          architectures and a relentless focus on quality.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:scale-[1.02]"
            style={{
              background:
                "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))",
              boxShadow: "var(--shadow-glow)",
            }}
          >
            View Projects
            <HiOutlineArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          </a>

          <a
            href="/Islam_Essam_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-[1.02]"
            style={{
              backgroundColor: "var(--bg-card)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-color)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <HiOutlineDocumentArrowDown className="w-4 h-4" />
            Download CV
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-[1.02]"
            style={{
              color: "var(--accent)",
              border: "1px solid var(--accent)",
              backgroundColor: "transparent",
            }}
          >
            <HiOutlineEnvelope className="w-4 h-4" />
            Contact Me
          </a>
        </motion.div>

        {/* Tech stack pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-3"
        >
          {["Kotlin", "Jetpack Compose", "Clean Architecture", "MVVM", "Firebase"].map(
            (tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg text-xs font-medium"
                style={{
                  backgroundColor: "var(--bg-card)",
                  color: "var(--text-tertiary)",
                  border: "1px solid var(--border-color)",
                }}
              >
                {tech}
              </span>
            )
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span
            className="text-xs font-medium tracking-wider uppercase"
            style={{ color: "var(--text-tertiary)" }}
          >
            Scroll
          </span>
          <div
            className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5"
            style={{ border: "2px solid var(--border-color)" }}
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-2 rounded-full"
              style={{ backgroundColor: "var(--accent)" }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
