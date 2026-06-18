'use client';
import { useEffect, useRef, useState } from 'react';

const SERVICES = [
  { letter: 'A', name: 'Branding Package', paddingTop: 60 },
  { letter: 'B', name: 'Content Creation', paddingTop: 180 },
  { letter: 'C', name: 'Digital Marketing', paddingTop: 120 },
  { letter: 'D', name: 'Growth PR and Events', paddingTop: 240 },
];

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRevealed(true); obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <section data-section-id="services" style={{ backgroundColor: '#fff', minHeight: 989, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px 0' }}>
      <div ref={ref} style={{ display: 'flex', flexDirection: 'row', width: '100%', height: '100%' }}>
        {SERVICES.map((s, i) => (
          <div
            key={s.letter}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              borderRight: i < SERVICES.length - 1 ? '1px solid #000' : undefined,
              padding: '0 32px',
              minHeight: 560,
              paddingTop: s.paddingTop,
              opacity: revealed ? 1 : 0,
              transform: revealed ? 'translateY(0)' : 'translateY(24px)',
              transition: `opacity 0.5s ease ${i * 120}ms, transform 0.5s ease ${i * 120}ms`,
            }}
          >
            <div style={{ width: 48, height: 48, border: '1.5px solid #000', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-montserrat), sans-serif', fontSize: 16, fontWeight: 600, color: '#000', marginBottom: 24 }}>
              {s.letter}
            </div>
            <div style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 700, fontSize: 'clamp(22px,2.8vw,40px)', color: '#000', lineHeight: 1.1 }}>
              {s.name}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
