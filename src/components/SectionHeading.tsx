export function SectionHeading({
  title,
  subtitle,
  align = "center",
}: {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={`mb-16 ${align === "center" ? "text-center" : "text-left"}`}>
      <h2
        className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-poppins)] tracking-tight"
        style={{ color: "var(--text-primary)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-4 text-lg max-w-2xl mx-auto"
          style={{ color: "var(--text-secondary)" }}
        >
          {subtitle}
        </p>
      )}
      <div
        className="mt-4 h-1 w-12 rounded-full mx-auto"
        style={{
          background: "linear-gradient(135deg, var(--gradient-start), var(--gradient-end))",
          marginLeft: align === "left" ? 0 : undefined,
        }}
      />
    </div>
  );
}
