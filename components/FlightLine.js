"use client";

import { useEffect, useRef } from "react";

function routeThrough(stops, bounds) {
  let route = "";
  let previous;
  for (const stop of stops) {
    const rect = stop.getBoundingClientRect();
    const x = rect.left - bounds.left;
    const y = rect.top - bounds.top;
    if (!previous) {
      route = `M${x} ${y}`;
    } else {
      if (y <= previous.y) continue;
      const middle = (previous.y + y) / 2;
      route += ` C${previous.x} ${middle} ${x} ${middle} ${x} ${y}`;
    }
    previous = { x, y };
  }
  return route;
}

// Every segment descends. Find the length at the target screen height even
// when a wide bend uses much more ink than a vertical section.
function lengthAtHeight(path, length, y) {
  let low = 0;
  let high = length;
  for (let i = 0; i < 18; i++) {
    const middle = (low + high) / 2;
    if (path.getPointAtLength(middle).y < y) low = middle;
    else high = middle;
  }
  return low;
}

export default function FlightLine() {
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    const marker = markerRef.current;
    const page = svg.parentElement;
    const sky = page.querySelector(".horizon");
    const contact = page.querySelector("#contact");
    const stops = page.querySelectorAll("[data-stop]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let dirty = true;
    let length = 0;

    function draw() {
      frame = 0;
      const bounds = page.getBoundingClientRect();
      if (dirty) {
        dirty = false;
        const split = (contact.getBoundingClientRect().top - bounds.top) / bounds.height;
        const route = routeThrough(stops, bounds);
        svg.setAttribute("viewBox", `0 0 ${bounds.width} ${bounds.height}`);
        svg.querySelector("linearGradient").setAttribute("y2", bounds.height);
        svg.querySelectorAll("stop").forEach((stop) => stop.setAttribute("offset", split));
        path.setAttribute("d", route);
        length = path.getTotalLength();
      }

      const view = window.innerHeight;
      const room = bounds.height - view;
      const full = reduced.matches || room < 60;
      const gone = Math.max(0, -bounds.top);
      const progress = full ? 1 : Math.min(1, gone / room);
      const y = gone + view * (0.5 + 0.45 * progress);
      const drawn = full ? length : lengthAtHeight(path, length, y);
      const tip = path.getPointAtLength(drawn);
      path.style.strokeDasharray = full ? "none" : `${drawn} ${length + 10}`;
      marker.setAttribute("cx", tip.x);
      marker.setAttribute("cy", tip.y);
      marker.setAttribute("r", "8");
      sky.style.transform = full ? "none" : `translateY(${Math.min(36, gone * 0.06)}px)`;
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function measure() {
      dirty = true;
      schedule();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(page);
    page.querySelectorAll("section, article, h1 > span, #contact h2").forEach((el) => observer.observe(el));
    document.fonts.addEventListener("loadingdone", measure);
    reduced.addEventListener("change", schedule);
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    measure();

    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", measure);
      reduced.removeEventListener("change", schedule);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg ref={svgRef} className="flight" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="route-ink" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0">
          <stop offset="1" stopColor="var(--color-cobalt)" />
          <stop offset="1" stopColor="var(--color-pink)" />
        </linearGradient>
      </defs>
      <path ref={pathRef} stroke="url(#route-ink)" strokeWidth="3" strokeLinecap="round" />
      <circle ref={markerRef} fill="var(--color-rose)" />
    </svg>
  );
}
