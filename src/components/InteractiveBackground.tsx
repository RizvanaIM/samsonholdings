interface InteractiveBackgroundProps {
  variant?: "samson" | "glezol";
}

export default function InteractiveBackground({
  variant = "samson",
}: InteractiveBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white"
    >
      <div
        className={`bg-dot-matrix absolute inset-0 ${
          variant === "glezol" ? "opacity-50" : "opacity-40"
        }`}
      />
    </div>
  );
}
