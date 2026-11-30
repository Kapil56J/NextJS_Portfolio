type OrbColor = "purple" | "blue" | "cyan";

const COLORS: Record<OrbColor, string> = {
  purple: "rgba(139, 92, 246, 0.35)",
  blue: "rgba(59, 130, 246, 0.3)",
  cyan: "rgba(56, 189, 248, 0.22)",
};

/** Soft radial glow used behind sections. Purely decorative. */
export default function GradientOrb({
  color = "purple",
  className = "",
}: {
  color?: OrbColor;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
      style={{ background: `radial-gradient(circle, ${COLORS[color]} 0%, transparent 70%)` }}
    />
  );
}
