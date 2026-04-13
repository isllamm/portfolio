"use client";

import AnimatedSection from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";
import {
  HiOutlineLightBulb,
  HiOutlineCodeBracketSquare,
  HiOutlineBolt,
  HiOutlinePaintBrush,
} from "react-icons/hi2";

const strengths = [
  {
    icon: HiOutlineLightBulb,
    title: "Turning Complex Ideas into Scalable Apps",
    description:
      "I thrive on translating intricate business requirements into clean, modular Android applications that grow with your product.",
  },
  {
    icon: HiOutlineCodeBracketSquare,
    title: "Writing Clean, Maintainable Code",
    description:
      "Every codebase I touch follows SOLID principles, Clean Architecture, and modern patterns — built for teams, not just for today.",
  },
  {
    icon: HiOutlineBolt,
    title: "Performance Optimization",
    description:
      "From reducing app startup times to eliminating jank, I obsess over every millisecond to deliver buttery-smooth experiences.",
  },
  {
    icon: HiOutlinePaintBrush,
    title: "Modern UI with Jetpack Compose",
    description:
      "I craft beautiful, responsive interfaces using Jetpack Compose — embracing declarative UI to build faster and iterate smarter.",
  },
];

export default function WhatIDoBest() {
  return (
    <section className="py-24 md:py-32 relative">
      <div
        className="absolute inset-0 opacity-50"
        style={{ backgroundColor: "var(--bg-secondary)" }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <SectionHeading
            title="What I Do Best"
            subtitle="The core strengths I bring to every project"
          />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 gap-6">
          {strengths.map((item, index) => (
            <AnimatedSection key={item.title} delay={index * 0.1}>
              <div
                className="group relative p-8 rounded-2xl h-full transition-all duration-300 hover:scale-[1.02] overflow-hidden"
                style={{
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  boxShadow: "var(--shadow-sm)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.boxShadow = "var(--shadow-glow)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-color)";
                  e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                }}
              >
                {/* Gradient hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 0%, var(--accent-glow), transparent 60%)",
                  }}
                />

                <div className="relative z-10">
                  <div
                    className="inline-flex p-3 rounded-xl mb-5"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent)",
                    }}
                  >
                    <item.icon className="w-6 h-6" />
                  </div>

                  <h3
                    className="text-lg font-bold font-[family-name:var(--font-poppins)] mb-3"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.title}
                  </h3>

                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
