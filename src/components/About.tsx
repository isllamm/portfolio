"use client";

import AnimatedSection from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";
import { HiOutlineDevicePhoneMobile, HiOutlineCodeBracket, HiOutlineRocketLaunch } from "react-icons/hi2";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <SectionHeading
            title="About Me"
            subtitle="A snapshot of who I am and what drives me"
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Text */}
          <AnimatedSection delay={0.1} direction="left">
            <div className="space-y-6">
              <p
                className="text-lg leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                I&apos;m a dedicated Android engineer with{" "}
                <span className="font-semibold" style={{ color: "var(--text-primary)" }}>
                  5+ years of experience
                </span>{" "}
                crafting high-quality mobile applications. My expertise spans Kotlin,
                Jetpack Compose, and Clean Architecture — with a deep passion for
                building software that&apos;s both performant and maintainable.
              </p>
              <p
                className="text-lg leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                From fintech platforms serving{" "}
                <span className="font-semibold" style={{ color: "var(--text-primary)" }}>
                  millions of users
                </span>{" "}
                to consumer-facing apps on the Play Store, I take pride in
                transforming complex requirements into elegant, scalable solutions.
                Currently building at the intersection of mobile engineering and
                financial technology.
              </p>
              <p
                className="text-lg leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                I believe great software is built with intention — clean code,
                thoughtful architecture, and a relentless commitment to the user
                experience.
              </p>
            </div>
          </AnimatedSection>

          {/* Highlight cards */}
          <AnimatedSection delay={0.2} direction="right">
            <div className="grid gap-4">
              {[
                {
                  icon: HiOutlineDevicePhoneMobile,
                  title: "Mobile-First Mindset",
                  desc: "Every line of code is written with the mobile user in mind — fast, fluid, and delightful.",
                },
                {
                  icon: HiOutlineCodeBracket,
                  title: "Architecture Obsessed",
                  desc: "Clean Architecture, MVVM, and SOLID principles aren't buzzwords — they're how I build.",
                },
                {
                  icon: HiOutlineRocketLaunch,
                  title: "Performance Driven",
                  desc: "I optimize relentlessly — from app startup times to smooth 60fps scrolling.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group p-5 rounded-2xl transition-all duration-300 hover:scale-[1.02]"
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
                  <div className="flex items-start gap-4">
                    <div
                      className="p-2.5 rounded-xl shrink-0"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        color: "var(--accent)",
                      }}
                    >
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3
                        className="font-semibold text-sm"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="mt-1 text-sm leading-relaxed"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
