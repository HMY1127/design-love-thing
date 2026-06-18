'use client';
import { useEffect, useRef, useState } from 'react';

const WORDS_L1 = ["NEXT,", "LET'S", "TAKE", "A", "LOOK", "AT"];
const WORDS_L2 = ["SOME", "JOURNEYS", "WE", "ARE", "HONORED", "TO BE IN"];

export default function PreviewIntro() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const s = sectionRef.current;
      if (!s) return;
      const scrolled = -s.getBoundingClientRect().top;
      const total = s.offsetHeight - window.innerHeight;
      setProgress(Math.max(0, Math.min(1, scrolled / total)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Panel: starts as a small centered card, expands to fill viewport
  const panelP = Math.min(1, progress * 1.8);          // completes at ~56% scroll
  const inset = Math.max(10, Math.round(280 * (1 - panelP)));
  const radius = Math.max(12, Math.round(100 * (1 - panelP)));

  // Words appear one-by-one in the second half of scroll
  const wordP = Math.max(0, (progress - 0.35) / 0.65);
  const allWords = [...WORDS_L1, ...WORDS_L2];
  const wordCount = Math.floor(wordP * (allWords.length + 2));

  const wordVis = (i: number) => i < wordCount;

  return (
    <section
      ref={sectionRef}
      data-section-id="preview"
      style={{ position: 'relative', height: '300vh', backgroundColor: '#fff' }}
    >
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}>
        {/* Expanding dark panel */}
        <div style={{
          position: 'absolute',
          top: inset, left: inset, right: inset, bottom: inset,
          backgroundColor: 'rgba(0,0,0,0.88)',
          borderRadius: radius,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
          padding: '40px clamp(24px,4vw,64px)',
          overflow: 'hidden',
        }}>
          {/* Line 1 */}
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '0 14px',
            justifyContent: 'center',
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(36px, 5vw, 72px)',
            color: 'white',
            lineHeight: 1.05,
          }}>
            {WORDS_L1.map((w, i) => (
              <span key={w} style={{
                display: 'inline-block',
                opacity: wordVis(i) ? 1 : 0,
                transform: wordVis(i) ? 'translateY(0)' : 'translateY(18px)',
                transition: 'opacity 0.4s ease, transform 0.4s ease',
              }}>{w}</span>
            ))}
          </div>

          {/* Line 2 */}
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '0 12px',
            justifyContent: 'center',
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontWeight: 400,
            fontSize: 'clamp(24px, 3.5vw, 52px)',
            color: 'white',
            lineHeight: 1.1,
          }}>
            {WORDS_L2.map((w, i) => (
              <span key={w} style={{
                display: 'inline-block',
                opacity: wordVis(WORDS_L1.length + i) ? 1 : 0,
                transform: wordVis(WORDS_L1.length + i) ? 'translateY(0)' : 'translateY(18px)',
                transition: 'opacity 0.4s ease, transform 0.4s ease',
              }}>{w}</span>
            ))}
          </div>

          {/* Sub-text */}
          <p style={{
            fontFamily: 'var(--font-inter), sans-serif',
            fontSize: 'clamp(12px, 1.1vw, 15px)',
            color: 'rgba(255,255,255,0.55)',
            textAlign: 'center',
            maxWidth: 480,
            margin: '8px 0 0',
            lineHeight: 1.6,
            opacity: wordVis(allWords.length) ? 1 : 0,
            transition: 'opacity 0.5s ease',
          }}>
            We helped our clients by delivering strategy-focused and visually engaging solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
