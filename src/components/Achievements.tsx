"use client";

import { useEffect, useRef, useState } from "react";
import AnimatedSection from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";
import {
  HiOutlineDevicePhoneMobile,
  HiOutlineArrowTrendingUp,
  HiOutlineUserGroup,
  HiOutlineCodeBracket,
  HiOutlineRocketLaunch,
} from "react-icons/hi2";

const achievements = [
  {
    icon: HiOutlineDevicePhoneMobile,
    value: 50,
    suffix: "+",
    label: "Android Apps Built",
    description: "End-to-end mobile applications",
  },
  {
    icon: HiOutlineArrowTrendingUp,
    value: 15,
    suffix: "+",
    label: "Apps Published",
    description: "Live on Google Play Store",
  },
  {
    icon: HiOutlineUserGroup,
    value: 5,
    suffix: "M+",
    label: "Users Served",
    description: "Across fintech platforms",
  },
  {
    icon: HiOutlineCodeBracket,
    value: 100,
    suffix: "%",
    label: "Kotlin Migration",
    description: "Java → Kotlin transition",
  },
  {
    icon: HiOutlineRocketLaunch,
    value: 38,
    suffix: "+",
    label: "Projects Delivered",
    description: "Across multiple industries",
  },
];

function CounterAnimation({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1500;
          const steps = 40;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="gradient-text text-4xl md:text-5xl font-bold font-[family-name:var(--font-poppins)]">
      {count}
      {suffix}
    </span>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 md:py-32 relative">
      <div
        className="absolute inset-0 opacity-50"
        style={{ backgroundColor: "var(--bg-secondary)" }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <AnimatedSection>
          <SectionHeading
            title="Impact & Achievements"
            subtitle="Numbers that reflect the work I've delivered"
          />
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {achievements.map((item, index) => (
            <AnimatedSection key={item.label} delay={index * 0.1}>
              <div
                className="group p-6 rounded-2xl text-center transition-all duration-300 hover:scale-[1.03]"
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
                <div
                  className="inline-flex p-3 rounded-xl mb-4"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent)",
                  }}
                >
                  <item.icon className="w-6 h-6" />
                </div>

                <div className="mb-2">
                  <CounterAnimation value={item.value} suffix={item.suffix} />
                </div>

                <h3
                  className="text-sm font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {item.label}
                </h3>
                <p
                  className="text-xs mt-1"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  {item.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
