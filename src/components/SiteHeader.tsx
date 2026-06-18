'use client';
import { useEffect, useState } from 'react';
import { PlusIcon, CircleArrowDownIcon } from './icons';

const SECTION_LABELS: Record<string, string> = {
  'who-we-are': 'Who we are  __001.',
  'preview': 'SOME JOURNEYS  __002.',
  'projects': 'SOME JOURNEYS  __002.',
  'services': 'We are here for you  __003.',
  'cta': 'We are here for you  __003.',
  'how-we-do': 'How we do this here, together  __004.',
  'footer': '',
  'hero': '',
};

export default function SiteHeader() {
  const [label, setLabel] = useState('');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const sections = document.querySelectorAll<HTMLElement>('[data-section-id]');

    sections.forEach((el) => {
      const id = el.dataset.sectionId ?? '';
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setLabel(SECTION_LABELS[id] ?? ''); },
        { threshold: 0, rootMargin: '-49px 0px -50% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 50,
        zIndex: 50,
        background: 'transparent',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          height: '100%',
          mixBlendMode: 'difference',
          color: 'white',
        }}
      >
        {/* LEFT */}
        <div style={{ display: 'flex', flexDirection: 'row', gap: 12, alignItems: 'center' }}>
          <PlusIcon width={24} height={24} />
          <span
            style={{
              fontFamily: 'var(--font-montserrat)',
              fontWeight: 700,
              fontSize: 20,
              letterSpacing: '-0.5px',
              color: 'inherit',
            }}
          >
            Creght
          </span>
        </div>

        {/* CENTER */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            gap: 8,
            alignItems: 'center',
            fontSize: 13,
            fontFamily: 'var(--font-inter)',
          }}
        >
          {label && <span>{label}</span>}
          {label && <CircleArrowDownIcon width={18} height={18} />}
        </div>

        {/* RIGHT */}
        <PlusIcon width={24} height={24} />
      </div>
    </header>
  );
}
