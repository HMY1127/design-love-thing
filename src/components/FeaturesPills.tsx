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
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const s = sectionRef.current;
      if (!s) return;
      const top = s.getBoundingClientRect().top;
      const scrolled = -top; // how far we've scrolled into the section
      if (scrolled <= 0) { setVisibleCount(0); return; }
      // trigger zone = extra scroll space = height - viewport = 2700 - 900 = 1800px
      const triggerZone = s.offsetHeight - window.innerHeight;
      const progress = Math.min(1, scrolled / triggerZone);
      setVisibleCount(Math.ceil(progress * (PILLS.length + 1)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      data-section-id="features"
      style={{ position: 'relative', height: '300vh', backgroundColor: '#262626' }}
    >
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '16px 12px',
          justifyContent: 'center', alignItems: 'center',
          maxWidth: 960, padding: '0 32px',
        }}>
          {PILLS.map((pill, i) => {
            const shown = i < visibleCount;
            return (
              <span key={pill} style={{
                border: '1px solid rgba(255,255,255,0.35)',
                borderRadius: 9999,
                padding: '10px 24px',
                fontSize: 'clamp(18px, 2.3vw, 32px)',
                fontFamily: 'var(--font-montserrat), sans-serif',
                fontWeight: 500,
                color: 'white',
                background: 'transparent',
                whiteSpace: 'nowrap',
                opacity: shown ? (i === 15 ? 0.4 : 1) : 0,
                filter: shown ? 'blur(0)' : 'blur(10px)',
                transform: shown ? 'translateY(0)' : 'translateY(16px)',
                transition: 'opacity 0.45s ease, filter 0.45s ease, transform 0.45s ease',
              }}>
                {pill}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
