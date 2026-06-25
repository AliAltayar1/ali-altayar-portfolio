'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function FloatingShapes() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const shapes = [
    {
      type: 'circle',
      size: 300,
      x: '15%',
      y: '20%',
      delay: 0,
      parallax: 20,
      opacity: 0.08,
    },
    {
      type: 'circle',
      size: 200,
      x: '75%',
      y: '60%',
      delay: 2,
      parallax: 30,
      opacity: 0.06,
    },
    {
      type: 'ring',
      size: 250,
      x: '60%',
      y: '15%',
      delay: 1,
      parallax: 15,
      opacity: 0.1,
    },
    {
      type: 'ring',
      size: 150,
      x: '25%',
      y: '70%',
      delay: 3,
      parallax: 25,
      opacity: 0.07,
    },
    {
      type: 'dot',
      size: 8,
      x: '80%',
      y: '30%',
      delay: 0.5,
      parallax: 40,
      opacity: 0.3,
    },
    {
      type: 'dot',
      size: 6,
      x: '10%',
      y: '85%',
      delay: 1.5,
      parallax: 35,
      opacity: 0.25,
    },
    {
      type: 'dot',
      size: 10,
      x: '50%',
      y: '45%',
      delay: 2.5,
      parallax: 20,
      opacity: 0.2,
    },
  ];

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: shape.x,
            top: shape.y,
            transform: `translate(${mousePos.x * shape.parallax}px, ${mousePos.y * shape.parallax}px)`,
            transition: 'transform 0.3s ease-out',
          }}
          animate={{
            y: [0, -12, 6, 0],
            rotate: [0, 1, -1, 0],
          }}
          transition={{
            duration: 6,
            delay: shape.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {shape.type === 'circle' && (
            <div
              className="rounded-full"
              style={{
                width: shape.size,
                height: shape.size,
                background: `radial-gradient(circle, var(--accent-primary), transparent)`,
                opacity: shape.opacity,
                filter: 'blur(40px)',
              }}
            />
          )}
          {shape.type === 'ring' && (
            <div
              className="rounded-full"
              style={{
                width: shape.size,
                height: shape.size,
                border: '1px solid var(--accent-primary)',
                opacity: shape.opacity,
              }}
            />
          )}
          {shape.type === 'dot' && (
            <div
              className="rounded-full"
              style={{
                width: shape.size,
                height: shape.size,
                background: 'var(--accent-primary)',
                opacity: shape.opacity,
                boxShadow: '0 0 20px var(--accent-glow)',
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
