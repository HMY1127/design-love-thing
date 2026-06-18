'use client';
import { useEffect, useState } from 'react';
import { PlusIcon, CircleArrowDownIcon } from './icons';

type LabelConfig = { text: string; sub?: string };

const LABELS: Record<string, LabelConfig> = {
  'hero':       { text: 'Reasonating Reality', sub: 'A full service marketing agency' },
  'who-we-are': { text: 'Who we are  __001.' },
  'features':   { text: 'Who we are  __001.' },
  'preview':    { text: 'SOME JOURNEYS  __002.' },
  'projects':   { text: 'SOME JOURNEYS  __002.' },
  'services':   { text: 'We are here for you  __003.' },
  'cta':        { text: 'We are here for you  __003.' },
  'how-we-do':  { text: 'How we do this here, together  __004.' },
  'footer':     { text: '' },
};

const NAV = [
  { label: 'Main',  href: '#hero' },
  { label: 'Works', href: '#projects' },
];
const CONTACTS = [
  { label: 'tel:+1234567890', href: 'tel:+1234567890' },
  { label: 'LinkedIn',        href: '#' },
  { label: 'Instagram',       href: '#' },
];

export default function SiteHeader() {
  const [current, setCurrent] = useState<LabelConfig>(LABELS['hero']);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const sections = document.querySelectorAll<HTMLElement>('[data-section-id]');
    sections.forEach((el) => {
      const id = el.dataset.sectionId ?? '';
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setCurrent(LABELS[id] ?? { text: '' }); },
        { threshold: 0, rootMargin: '-49px 0px -50% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        height: 50, zIndex: 100, background: 'transparent',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', padding: '0 24px',
          height: '100%', mixBlendMode: 'difference', color: 'white',
        }}>
          {/* LEFT — logo */}
          <button
            onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            style={{ display: 'flex', gap: 10, alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', padding: 0 }}
          >
            <PlusIcon width={18} height={18} />
            <span style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 700, fontSize: 18, letterSpacing: '-0.5px' }}>
              Creght
            </span>
          </button>

          {/* CENTER — dynamic label */}
          <div style={{
            display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'center',
            fontFamily: 'var(--font-inter)', fontSize: 11, lineHeight: 1.3, textAlign: 'center',
          }}>
            {current.text && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>{current.text}</span>
                {!current.sub && <CircleArrowDownIcon width={14} height={14} />}
              </div>
            )}
            {current.sub && <span style={{ opacity: 0.65 }}>{current.sub}</span>}
          </div>

          {/* RIGHT — location info + menu toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', fontFamily: 'var(--font-inter)', fontSize: 10, lineHeight: 1.4 }}>
              <span>Based in CHENGDU</span>
              <span style={{ opacity: 0.65 }}>CST. 2023</span>
            </div>
            <button
              onClick={() => setMenuOpen(v => !v)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', padding: 4, display: 'flex', alignItems: 'center' }}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen
                ? <span style={{ fontSize: 20, lineHeight: 1, fontFamily: 'var(--font-montserrat)', display: 'block' }}>×</span>
                : <PlusIcon width={20} height={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Overlay menu */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 99,
        backgroundColor: '#0b0a0a',
        opacity: menuOpen ? 1 : 0,
        pointerEvents: menuOpen ? 'auto' : 'none',
        transition: 'opacity 0.4s ease',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 60px',
      }}>
        <nav style={{ marginBottom: 56 }}>
          {NAV.map((item, i) => (
            <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} style={{
              display: 'block',
              fontFamily: 'var(--font-montserrat)', fontWeight: 700,
              fontSize: 'clamp(52px, 8vw, 100px)', color: 'white',
              textDecoration: 'none', lineHeight: 1.0,
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(40px)',
              transition: `opacity 0.4s ease ${i * 90 + 80}ms, transform 0.4s ease ${i * 90 + 80}ms`,
            }}>{item.label}</a>
          ))}
        </nav>
        <div style={{ width: 48, height: 1, backgroundColor: 'rgba(255,255,255,0.2)', marginBottom: 28 }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {CONTACTS.map((item, i) => (
            <a key={item.label} href={item.href} style={{
              fontFamily: 'var(--font-inter)', fontSize: 14,
              color: 'rgba(255,255,255,0.6)', textDecoration: 'none',
              letterSpacing: '0.02em',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
              transition: `opacity 0.35s ease ${i * 55 + 260}ms, transform 0.35s ease ${i * 55 + 260}ms`,
            }}>{item.label}</a>
          ))}
        </div>
      </div>
    </>
  );
}
