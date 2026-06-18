'use client';
import { useEffect, useRef, useState } from 'react';

const PILLS = [
  "High Conversion", "Strategy focused", "Mobile First",
  "Improve Business Metrics", "Animation and 3D", "Design review",
  "Logo & Branding", "Social Media Management", "Full Production",
  "Launch New Product", "Visually Rich", "Website",
  "Graphic Design", "Reels for Instagram", "Strategy-Driven",
  "and moooooore"
];

export default function FeaturesPills() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section data-section-id="features" style={{ position: 'relative', height: '300vh', backgroundColor: '#262626' }}>
      <div ref={ref} style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 12px', justifyContent: 'center', alignItems: 'center', maxWidth: 900, padding: '0 32px' }}>
          {PILLS.map((pill, i) => (
            <span
              key={pill}
              style={{
                border: '1px solid rgba(255,255,255,0.35)',
                borderRadius: 9999,
                padding: '10px 24px',
                fontSize: 'clamp(18px, 2.5vw, 34px)',
                fontFamily: 'var(--font-montserrat), sans-serif',
                fontWeight: 500,
                color: 'white',
                background: 'transparent',
                whiteSpace: 'nowrap',
                opacity: i === 15 ? (visible ? 0.4 : 0) : (visible ? 1 : 0),
                filter: visible ? 'blur(0)' : 'blur(10px)',
                transform: visible ? 'translateY(0)' : 'translateY(14px)',
                transition: `opacity 0.5s ease ${i * 80}ms, filter 0.5s ease ${i * 80}ms, transform 0.5s ease ${i * 80}ms`,
              }}
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
