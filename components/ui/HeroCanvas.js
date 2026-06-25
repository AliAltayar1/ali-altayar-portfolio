'use client';

import { useEffect, useRef } from 'react';

export default function HeroCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // Detect reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- Geodesic / Constellation Network ---
    // A meaningful structure: interconnected nodes forming a geodesic-like structure
    // symbolizing technology, networks, and connections
    const nodes = [];
    const NODE_COUNT = Math.min(Math.floor((width * height) / 12000), 80);
    const CONNECTION_DISTANCE = Math.min(width, height) * 0.25;

    // Create nodes in a structured pattern (golden angle spiral + some random)
    const centerX = width * 0.5;
    const centerY = height * 0.5;
    const maxRadius = Math.min(width, height) * 0.45;

    for (let i = 0; i < NODE_COUNT; i++) {
      const goldenAngle = i * 2.399963;
      const r = Math.sqrt(i / NODE_COUNT) * maxRadius;
      const x = centerX + Math.cos(goldenAngle) * r + (Math.random() - 0.5) * 60;
      const y = centerY + Math.sin(goldenAngle) * r + (Math.random() - 0.5) * 60;

      nodes.push({
        x,
        y,
        baseX: x,
        baseY: y,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 1,
        phase: Math.random() * Math.PI * 2,
        speed: 0.002 + Math.random() * 0.003,
        orbitRadius: 15 + Math.random() * 25,
      });
    }

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.01;

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Get theme
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
      const accentColor = isDark ? [226, 125, 96] : [214, 106, 79];
      const secondaryColor = isDark ? [232, 168, 124] : [232, 168, 124];

      // Update node positions (orbital motion)
      nodes.forEach((node) => {
        if (!prefersReducedMotion) {
          node.phase += node.speed;
          node.x = node.baseX + Math.cos(node.phase) * node.orbitRadius;
          node.y = node.baseY + Math.sin(node.phase * 0.7) * node.orbitRadius;

          // Mouse repulsion
          const dx = node.x - mx;
          const dy = node.y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const force = (150 - dist) / 150;
            node.x += (dx / dist) * force * 20;
            node.y += (dy / dist) * force * 20;
          }
        }
      });

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DISTANCE) {
            const opacity = (1 - dist / CONNECTION_DISTANCE) * 0.15;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[j].y !== undefined ? nodes[i].y : 0);
            ctx.lineTo(nodes[j].x, nodes[j].y);

            // Gradient line
            const gradient = ctx.createLinearGradient(
              nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y
            );
            gradient.addColorStop(0, `rgba(${accentColor.join(',')}, ${opacity})`);
            gradient.addColorStop(1, `rgba(${secondaryColor.join(',')}, ${opacity * 0.6})`);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach((node) => {
        // Glow
        const glowGradient = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, node.radius * 8
        );
        glowGradient.addColorStop(0, `rgba(${accentColor.join(',')}, 0.15)`);
        glowGradient.addColorStop(1, `rgba(${accentColor.join(',')}, 0)`);
        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 8, 0, Math.PI * 2);
        ctx.fill();

        // Node
        ctx.fillStyle = `rgba(${accentColor.join(',')}, 0.6)`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw central geometric shape (hexagon-like structure)
      const hexRadius = 80 + Math.sin(time) * 5;
      const hexCenterX = centerX + mouseRef.current.x * 0.01 - width * 0.005;
      const hexCenterY = centerY + mouseRef.current.y * 0.01 - height * 0.005;

      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6 + time * 0.1;
        const hx = hexCenterX + Math.cos(angle) * hexRadius;
        const hy = hexCenterY + Math.sin(angle) * hexRadius;
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(${accentColor.join(',')}, 0.08)`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Inner hexagon
      const innerRadius = hexRadius * 0.6;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i + time * 0.15;
        const hx = hexCenterX + Math.cos(angle) * innerRadius;
        const hy = hexCenterY + Math.sin(angle) * innerRadius;
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(${accentColor.join(',')}, 0.05)`;
      ctx.stroke();

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-canvas"
      aria-hidden="true"
    />
  );
}
