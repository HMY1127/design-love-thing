'use client';
import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mx = -200, my = -200;
    let rx = -200, ry = -200;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;
      }
    };

    // Ring follows with lerp
    let raf: number;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const animate = () => {
      rx = lerp(rx, mx, 0.12);
      ry = lerp(ry, my, 0.12);
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx - 20}px, ${ry - 20}px)`;
      }
      raf = requestAnimationFrame(animate);
    };

    const onEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = '1';
      if (ringRef.current) ringRef.current.style.opacity = '1';
    };
    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    // Scale ring on hoverable elements
    const onHoverIn = () => {
      if (ringRef.current) { ringRef.current.style.transform += ' scale(1.8)'; ringRef.current.style.opacity = '0.4'; }
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseenter', onEnter);
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(animate);

    // Custom cursor CSS
    document.body.style.cursor = 'none';

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseenter', onEnter);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
      document.body.style.cursor = '';
    };
  }, []);

  const base: React.CSSProperties = {
    position: 'fixed', top: 0, left: 0,
    pointerEvents: 'none', zIndex: 9999,
    borderRadius: '50%', opacity: 0,
    transition: 'opacity 0.2s ease',
  };

  return (
    <>
      {/* Dot */}
      <div ref={dotRef} style={{
        ...base,
        width: 8, height: 8,
        backgroundColor: 'white',
        mixBlendMode: 'difference',
      }} />
      {/* Ring */}
      <div ref={ringRef} style={{
        ...base,
        width: 40, height: 40,
        border: '1.5px solid rgba(255,255,255,0.7)',
        mixBlendMode: 'difference',
        transition: 'opacity 0.2s ease, transform 0.15s ease',
      }} />
    </>
  );
}
