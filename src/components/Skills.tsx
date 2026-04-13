"use client";

import AnimatedSection from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";
import {
  HiOutlineDevicePhoneMobile,
  HiOutlineCubeTransparent,
  HiOutlineGlobeAlt,
  HiOutlineBeaker,
  HiOutlineWrenchScrewdriver,
} from "react-icons/hi2";
import { IconType } from "react-icons";

interface SkillGroup {
  title: string;
  icon: IconType;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
  {
    title: "Android",
    icon: HiOutlineDevicePhoneMobile,
    skills: [
      "Jetpack Compose",
      "XML Layouts",
      "Navigation",
      "Room",
      "DataStore",
      "Firebase",
      "Hilt / Koin",
      "Coroutines",
      "Flow",
    ],
  },
  {
    title: "Architecture",
    icon: HiOutlineCubeTransparent,
    skills: [
      "MVVM",
      "MVI",
      "Clean Architecture",
      "SOLID Principles",
      "Multi-Module",
      "KMP",
    ],
  },
  {
    title: "Networking",
    icon: HiOutlineGlobeAlt,
    skills: [
      "Retrofit",
      "OkHttp",
      "Ktor",
      "GraphQL",
      "REST APIs",
      "WebSockets",
    ],
  },
  {
    title: "Testing",
    icon: HiOutlineBeaker,
    skills: [
      "JUnit",
      "Mockito",
      "Espresso",
      "Turbine",
      "UI Testing",
      "TDD",
    ],
  },
  {
    title: "Tools & DevOps",
    icon: HiOutlineWrenchScrewdriver,
    skills: [
      "Git",
      "GitHub",
      "GitLab",
      "CI/CD",
      "Figma",
      "Jira",
      "Android Studio",
      "Gradle",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <SectionHeading
            title="Skills & Technologies"
            subtitle="The tools and technologies I use to bring ideas to life"
          />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => (
            <AnimatedSection key={group.title} delay={index * 0.1}>
              <div
                className="group p-6 rounded-2xl h-full transition-all duration-300 hover:scale-[1.02]"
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
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="p-2.5 rounded-xl transition-colors duration-300"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent)",
                    }}
                  >
                    <group.icon className="w-5 h-5" />
                  </div>
                  <h3
                    className="text-lg font-semibold font-[family-name:var(--font-poppins)]"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        color: "var(--text-secondary)",
                        border: "1px solid var(--border-color)",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
