"use client";

import AnimatedSection from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";
import { HiOutlineBriefcase } from "react-icons/hi2";

const experiences = [
  {
    company: "Cashi (Alsoug)",
    role: "Android Developer",
    period: "2025 – Present",
    current: true,
    highlights: [
      "Engineering fintech applications serving 5M+ users across mobile and POS platforms",
      "Building scalable payment infrastructure with Kotlin and Clean Architecture",
      "Driving performance and security optimizations across critical transaction flows",
      "Collaborating cross-functionally with backend, product, and design teams",
    ],
  },
  {
    company: "Tawajood",
    role: "Android Developer",
    period: "2022 – 2025",
    current: false,
    highlights: [
      "Delivered 15+ production Android applications published on Google Play",
      "Contributed to 38+ projects across diverse industries and use cases",
      "Led the migration from Java to Kotlin, modernizing the entire codebase",
      "Refactored legacy systems to implement Clean Architecture and MVVM patterns",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 relative">
      {/* Subtle background accent */}
      <div
        className="absolute inset-0 opacity-50"
        style={{ backgroundColor: "var(--bg-secondary)" }}
      />

      <div className="relative max-w-4xl mx-auto px-6">
        <AnimatedSection>
          <SectionHeading
            title="Experience"
            subtitle="Where I've made an impact"
          />
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-[19px] top-0 bottom-0 w-px hidden md:block"
            style={{
              background: `linear-gradient(to bottom, var(--accent), var(--border-color))`,
            }}
          />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <AnimatedSection key={exp.company} delay={index * 0.15}>
                <div className="relative flex gap-6">
                  {/* Timeline dot */}
                  <div className="hidden md:flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        exp.current ? "animate-pulse-glow" : ""
                      }`}
                      style={{
                        backgroundColor: exp.current
                          ? "var(--accent)"
                          : "var(--bg-card)",
                        border: exp.current
                          ? "none"
                          : "2px solid var(--border-color)",
                      }}
                    >
                      <HiOutlineBriefcase
                        className="w-4 h-4"
                        style={{
                          color: exp.current
                            ? "white"
                            : "var(--text-tertiary)",
                        }}
                      />
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className="flex-1 p-6 md:p-8 rounded-2xl transition-all duration-300 hover:scale-[1.01]"
                    style={{
                      backgroundColor: "var(--bg-card)",
                      border: "1px solid var(--border-color)",
                      boxShadow: "var(--shadow-md)",
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3
                          className="text-xl font-bold font-[family-name:var(--font-poppins)]"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {exp.company}
                        </h3>
                        <p
                          className="text-sm font-medium mt-1"
                          style={{ color: "var(--accent)" }}
                        >
                          {exp.role}
                        </p>
                      </div>
                      <span
                        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor: exp.current
                            ? "var(--accent-soft)"
                            : "var(--bg-secondary)",
                          color: exp.current
                            ? "var(--accent)"
                            : "var(--text-tertiary)",
                          border: `1px solid ${
                            exp.current
                              ? "var(--accent-glow)"
                              : "var(--border-color)"
                          }`,
                        }}
                      >
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-3">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                            style={{ backgroundColor: "var(--accent)" }}
                          />
                          <span
                            className="text-sm leading-relaxed"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            {highlight}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
