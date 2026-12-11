type Color = "violet" | "cyan" | "emerald" | "pink" | "orange" | "blue";

export default function FlipCard({
  front,
  back,
  className = "h-64",
  color = "violet",
  direction = "vertical",
}: {
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
  color?: Color;
  direction?: "vertical" | "horizontal";
}) {
  return (
    <div
      className={`flip flip-${color} ${direction === "horizontal" ? "flip-x" : ""} ${className}`}
      tabIndex={0}
    >
      <div className="flip-inner">
        <div className="flip-face flip-front">{front}</div>
        <div className="flip-face flip-back">{back}</div>
      </div>
    </div>
  );
}