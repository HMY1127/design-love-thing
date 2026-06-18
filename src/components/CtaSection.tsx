'use client';
import { useEffect, useRef } from 'react';

// SVG text along a circular path
function ArcText({ text, r, clockwise = true }: { text: string; r: number; clockwise?: boolean }) {
  const id = `arc-${r}-${clockwise ? 'cw' : 'ccw'}`;
  const d = clockwise
    ? `M ${200 - r},200 a ${r},${r} 0 0,1 ${r * 2},0 a ${r},${r} 0 0,1 -${r * 2},0`
    : `M ${200 + r},200 a ${r},${r} 0 0,0 -${r * 2},0 a ${r},${r} 0 0,0 ${r * 2},0`;
  return (
    <>
      <defs><path id={id} d={d} /></defs>
      <text fontSize={Math.max(7, 14 - r / 30)} fill="rgba(255,255,255,0.55)" fontFamily="var(--font-montserrat)">
        <textPath href={`#${id}`} startOffset="0%">{text}</textPath>
      </text>
    </>
  );
}

export default function CtaSection() {
  const discRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = discRef.current;
    if (!el) return;
    let angle = 0;
    let rafId: number;
    const spin = () => {
      angle += 0.15;
      el.style.transform = `rotate(${angle}deg)`;
      rafId = requestAnimationFrame(spin);
    };
    rafId = requestAnimationFrame(spin);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      data-section-id="cta"
      style={{
        backgroundColor: '#262626',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 40px',
        gap: 64,
      }}
    >
      {/* Heading */}
      <h2 style={{
        fontFamily: 'var(--font-montserrat), sans-serif',
        fontWeight: 300,
        fontSize: 'clamp(36px, 6vw, 88px)',
        color: '#fff',
        textAlign: 'center',
        lineHeight: 1.05,
        letterSpacing: '-1px',
        margin: 0,
        maxWidth: 900,
      }}>
        LET&apos;S BUILD SOMETHING EXTRAORDINARY TOGETHER.
      </h2>

      {/* Vinyl disc */}
      <div ref={discRef} style={{ width: 'clamp(240px, 28vw, 420px)', aspectRatio: '1', flexShrink: 0 }}>
        <svg viewBox="0 0 400 400" width="100%" height="100%">
          {/* Outer black disc */}
          <circle cx="200" cy="200" r="190" fill="#111" />

          {/* Groove rings */}
          {[150, 130, 110, 90, 70].map((r) => (
            <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
          ))}

          {/* Center circle */}
          <circle cx="200" cy="200" r="48" fill="#1a1a1a" />
          <circle cx="200" cy="200" r="8" fill="#333" />

          {/* Arced text layers */}
          <ArcText r={175} text="Today is better than yesterday · Today is better than yesterday · " clockwise />
          <ArcText r={158} text="Streamline Workflow Processes · Launch New Products · Improve Key Business Metrics · " clockwise />
          <ArcText r={142} text="Achieve Awards &amp; Recognitions · Boost Online Presence · Create Unforgettable Brand Experience · " clockwise={false} />

          {/* Radial number labels */}
          {[100, 200, 300, 500, 700, 900].map((n, i) => {
            const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
            const rr = 62;
            const x = 200 + rr * Math.cos(a);
            const y = 200 + rr * Math.sin(a);
            return <text key={n} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="9" fill="rgba(255,255,255,0.45)" fontFamily="var(--font-montserrat)">{n}</text>;
          })}
        </svg>

        {/* Center text overlay (not rotated — positioned relative to container) */}
      </div>

      {/* Center text below disc */}
      <div style={{
        fontFamily: 'var(--font-montserrat), sans-serif',
        fontWeight: 700,
        fontSize: 'clamp(13px, 1.4vw, 18px)',
        color: '#fff',
        textAlign: 'center',
        letterSpacing: '0.02em',
        marginTop: -32,
      }}>
        Look who just found me
      </div>
    </section>
  );
}
