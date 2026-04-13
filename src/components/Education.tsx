"use client";

import AnimatedSection from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";
import { HiOutlineAcademicCap } from "react-icons/hi2";

export default function Education() {
  return (
    <section id="education" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <AnimatedSection>
          <SectionHeading title="Education" />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div
            className="group p-8 rounded-2xl transition-all duration-300 hover:scale-[1.01]"
            style={{
              backgroundColor: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              boxShadow: "var(--shadow-md)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.boxShadow = "var(--shadow-glow)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border-color)";
              e.currentTarget.style.boxShadow = "var(--shadow-md)";
            }}
          >
            <div className="flex items-start gap-5">
              <div
                className="p-3 rounded-xl shrink-0"
                style={{
                  backgroundColor: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                <HiOutlineAcademicCap className="w-7 h-7" />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3
                      className="text-xl font-bold font-[family-name:var(--font-poppins)]"
                      style={{ color: "var(--text-primary)" }}
                    >
                      BSc in Computer Science
                    </h3>
                    <p
                      className="text-base font-medium mt-1"
                      style={{ color: "var(--accent)" }}
                    >
                      Benha University
                    </p>
                  </div>

                  <span
                    className="inline-flex items-center px-4 py-2 rounded-xl text-sm font-semibold"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent)",
                      border: "1px solid var(--accent-glow)",
                    }}
                  >
                    GPA: 3.29
                  </span>
                </div>

                <p
                  className="mt-4 text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Focused on software engineering, data structures, algorithms,
                  and mobile application development. Built a strong foundation
                  in computer science fundamentals that drives my engineering
                  approach today.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
