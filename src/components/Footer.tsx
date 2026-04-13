"use client";

import { HiOutlineHeart } from "react-icons/hi2";

export default function Footer() {
  return (
    <footer
      className="py-8"
      style={{
        borderTop: "1px solid var(--border-color)",
        backgroundColor: "var(--bg-primary)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-sm flex items-center gap-1"
            style={{ color: "var(--text-tertiary)" }}
          >
            © {new Date().getFullYear()} Islam Essam. Built with{" "}
            <HiOutlineHeart
              className="w-4 h-4 inline"
              style={{ color: "var(--accent)" }}
            />{" "}
            and Next.js
          </p>

          <div className="flex items-center gap-6">
            {[
              { label: "GitHub", href: "https://github.com/islamessam" },
              { label: "LinkedIn", href: "https://linkedin.com/in/islamessam" },
              { label: "Email", href: "mailto:isllamessam@gmail.com" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="text-sm transition-colors duration-200"
                style={{ color: "var(--text-tertiary)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--accent)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--text-tertiary)")
                }
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
