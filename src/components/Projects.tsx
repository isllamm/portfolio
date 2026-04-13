"use client";

import AnimatedSection from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";
import { HiOutlineArrowTopRightOnSquare } from "react-icons/hi2";

const projects = [
  {
    name: "Cashi Mobile",
    description:
      "A comprehensive fintech platform powering mobile payments, merchant solutions, and secure financial transactions for millions of users across the region.",
    tech: ["Kotlin", "KMP", "Clean Architecture", "Retrofit", "Firebase", "Hilt"],
    features: [
      "Secure payment processing",
      "Merchant POS integration",
      "Real-time transaction tracking",
      "Multi-language support",
    ],
    gradient: "from-indigo-500 to-purple-600",
    category: "Fintech",
  },
  {
    name: "E-Commerce Platform",
    description:
      "A full-featured shopping app with modern UI, real-time inventory, and seamless checkout flows — built for scale and speed.",
    tech: ["Kotlin", "Jetpack Compose", "MVVM", "Room", "Coroutines"],
    features: [
      "Product catalog & search",
      "Cart & wishlist management",
      "Payment gateway integration",
      "Push notifications",
    ],
    gradient: "from-emerald-500 to-teal-600",
    category: "E-Commerce",
  },
  {
    name: "Healthcare App",
    description:
      "A patient-facing healthcare platform enabling appointment booking, telemedicine consultations, and secure medical records access.",
    tech: ["Kotlin", "MVI", "Ktor", "DataStore", "Firebase"],
    features: [
      "Appointment scheduling",
      "Video consultations",
      "Medical records storage",
      "Prescription tracking",
    ],
    gradient: "from-blue-500 to-cyan-600",
    category: "Healthcare",
  },
  {
    name: "Logistics Tracker",
    description:
      "A real-time delivery and fleet management system with GPS tracking, route optimization, and driver coordination tools.",
    tech: ["Kotlin", "Google Maps SDK", "WebSockets", "Clean Architecture"],
    features: [
      "Real-time GPS tracking",
      "Route optimization",
      "Driver management",
      "Delivery analytics",
    ],
    gradient: "from-amber-500 to-orange-600",
    category: "Logistics",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <SectionHeading
            title="Featured Projects"
            subtitle="A selection of work I'm proud of"
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <AnimatedSection key={project.name} delay={index * 0.1}>
              <div
                className="group h-full rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02]"
                style={{
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  boxShadow: "var(--shadow-md)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "var(--shadow-lg)";
                  e.currentTarget.style.borderColor = "var(--border-hover)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "var(--shadow-md)";
                  e.currentTarget.style.borderColor = "var(--border-color)";
                }}
              >
                {/* Gradient header */}
                <div
                  className={`h-2 bg-gradient-to-r ${project.gradient}`}
                />

                <div className="p-6 md:p-8">
                  {/* Category badge */}
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent)",
                    }}
                  >
                    {project.category}
                  </span>

                  <h3
                    className="text-xl font-bold font-[family-name:var(--font-poppins)] mb-3"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {project.name}
                  </h3>

                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md text-[11px] font-medium"
                        style={{
                          backgroundColor: "var(--bg-secondary)",
                          color: "var(--text-tertiary)",
                          border: "1px solid var(--border-color)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Features */}
                  <ul className="space-y-2">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <span
                          className="w-1 h-1 rounded-full shrink-0"
                          style={{ backgroundColor: "var(--accent)" }}
                        />
                        <span
                          className="text-xs"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Action */}
                  <div className="mt-6 pt-5" style={{ borderTop: "1px solid var(--border-color)" }}>
                    <button
                      className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200"
                      style={{ color: "var(--accent)" }}
                    >
                      View Details
                      <HiOutlineArrowTopRightOnSquare className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
