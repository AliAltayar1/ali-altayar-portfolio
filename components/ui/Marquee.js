"use client";

export default function Marquee({
  children,
  direction = "left",
  speed = 40,
  className = "",
}) {
  const animationClass =
    direction === "left" ? "animate-marquee" : "animate-marquee-reverse";

  return (
    <div dir="ltr" className={`overflow-hidden ${className}`}>
      <div
        className={`flex gap-4 w-max ${animationClass}`}
        style={{ "--marquee-duration": `${speed}s` }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
