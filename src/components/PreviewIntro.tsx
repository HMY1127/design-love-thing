'use client';
import { useEffect, useRef, useState } from 'react';

const LINE1 = ['NEXT,', "LET'S", 'TAKE', 'A', 'LOOK', 'AT'];
const LINE2 = ['SOME', 'JOURNEYS', 'WE', 'ARE', 'HONORED', 'TO BE IN'];

export default function PreviewIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRevealed(true); obs.disconnect(); } }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const wordStyle = (i: number): React.CSSProperties => ({
    display: 'inline-block',
    opacity: revealed ? 1 : 0,
    transform: revealed ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.5s ease ${i * 60}ms, transform 0.5s ease ${i * 60}ms`,
  });
  return (
    <section data-section-id="preview" style={{ position: 'relative', height: '300vh', backgroundColor: '#fff' }}>
      <div ref={ref} style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', inset: 10, backgroundColor: 'rgba(0,0,0,0.85)', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, padding: '40px 48px' }}>
          <div style={{ textAlign: 'center', fontFamily: 'var(--font-montserrat), sans-serif', color: 'white' }}>
            <div style={{ fontSize: 'clamp(40px,5vw,72px)', fontWeight: 700, lineHeight: 1.1, marginBottom: 16, display: 'flex', flexWrap: 'wrap', gap: '0 16px', justifyContent: 'center' }}>
              {LINE1.map((w, i) => <span key={w} style={wordStyle(i)}>{w}</span>)}
            </div>
            <div style={{ fontSize: 'clamp(28px,3.5vw,52px)', fontWeight: 400, lineHeight: 1.15, opacity: revealed ? 0.9 : 0, display: 'flex', flexWrap: 'wrap', gap: '0 12px', justifyContent: 'center', transition: 'opacity 0.5s ease 400ms' }}>
              {LINE2.map((w, i) => <span key={w} style={wordStyle(LINE1.length + i)}>{w}</span>)}
            </div>
          </div>
          <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.6)', textAlign: 'center', maxWidth: 480, margin: 0 }}>
            We helped our clients by delivering strategy-focused and visually engaging solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
