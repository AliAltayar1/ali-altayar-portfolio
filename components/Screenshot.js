"use client";

function tilt(event) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const frame = event.currentTarget;
  const bounds = frame.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  frame.firstElementChild.style.transform = `translate(${-x * 12}px, ${-y * 8}px) scale(1.04)`;
}

function reset(event) {
  event.currentTarget.firstElementChild.style.transform = "";
}

export default function Screenshot({ children }) {
  return (
    <div className="shot" onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}>
      <div>{children}</div>
    </div>
  );
}
