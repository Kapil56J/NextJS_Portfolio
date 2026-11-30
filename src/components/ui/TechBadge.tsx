export default function TechBadge({
  children,
  size = "sm",
}: {
  children: React.ReactNode;
  size?: "sm" | "md";
}) {
  const sizing = size === "md" ? "px-3 py-1.5 text-[13px]" : "px-2.5 py-1 text-xs";
  return (
    <span
      className={`inline-flex items-center rounded-full border border-border bg-white/[0.03] font-medium text-muted ${sizing}`}
    >
      {children}
    </span>
  );
}
