'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const PROJECTS = [
  {
    name: 'SPACELAB',
    services: ['E-Commerce', 'Creative Website Architecture', 'UX/UI Design', 'Back-end Development', 'WebGL Animation', 'Leaderboard Platform'],
    date: '12.02.2024',
    image: '/images/proj-spacelab.webp',
  },
  {
    name: 'MERRY',
    services: ['Brand Strategy', 'Brand Identity', 'Website Development', 'Social Media Design & Reels'],
    date: '09.02.2024',
    image: '/images/proj-merry.webp',
  },
  {
    name: 'BYSIRTEAM',
    services: ['Creative Idea', 'Brand Identity', 'UX/UI Design', '3D Render Development', 'Social Media Design & Reels'],
    date: '12.02.2024',
    image: '/images/proj-bysir.webp',
  },
  {
    name: 'EMILY',
    services: ['UX/UI Design', 'Website Development', 'Personal Brand'],
    date: '09.02.2024',
    image: '/images/proj-emily.webp',
  },
  {
    name: 'YODEZEAL',
    services: ['Design Review', 'Creative Strategy', 'UX/UI Design', 'Website Development'],
    date: '12.02.2024',
    image: '/images/proj-yodezeal.webp',
  },
];

export default function ProjectsShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrolled = -rect.top;
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.max(0, Math.min(1, scrolled / total));
      const idx = Math.min(PROJECTS.length - 1, Math.floor(progress * PROJECTS.length));
      setActiveIndex(idx);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      data-section-id="projects"
      style={{ position: 'relative', height: `${PROJECTS.length * 100}vh`, backgroundColor: '#000' }}
    >
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}>
        {PROJECTS.map((project, i) => (
          <div
            key={project.name}
            style={{
              position: 'absolute',
              inset: 0,
              opacity: activeIndex === i ? 1 : 0,
              transition: 'opacity 0.6s ease',
              pointerEvents: activeIndex === i ? 'auto' : 'none',
            }}
          >
            {/* Background image */}
            <Image
              src={project.image}
              alt={project.name}
              fill
              style={{ objectFit: 'cover', objectPosition: 'center' }}
              priority={i === 0}
            />
            {/* Dark overlay */}
            <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.42)' }} />

            {/* Project name - huge, bottom-left */}
            <div style={{
              position: 'absolute',
              bottom: 80,
              left: 40,
              fontFamily: 'var(--font-montserrat), sans-serif',
              fontWeight: 700,
              fontSize: 'clamp(64px, 9.4vw, 135px)',
              color: '#fff',
              lineHeight: 0.9,
              letterSpacing: '-2px',
            }}>
              {project.name}
            </div>

            {/* Services list - right side, vertically centered */}
            <div style={{
              position: 'absolute',
              right: 48,
              top: '50%',
              transform: 'translateY(-50%)',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              textAlign: 'right',
            }}>
              {project.services.map((s) => (
                <span key={s} style={{
                  fontFamily: 'var(--font-inter), sans-serif',
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.85)',
                  letterSpacing: '0.02em',
                }}>
                  {s}
                </span>
              ))}
            </div>

            {/* Date - bottom left above name */}
            <div style={{
              position: 'absolute',
              bottom: 32,
              left: 40,
              fontFamily: 'var(--font-inter), sans-serif',
              fontSize: 12,
              color: 'rgba(255,255,255,0.6)',
              letterSpacing: '0.05em',
            }}>
              {project.date}
            </div>

            {/* View Project link */}
            <div style={{
              position: 'absolute',
              bottom: 52,
              right: 48,
              fontFamily: 'var(--font-inter), sans-serif',
              fontSize: 13,
              color: 'rgba(255,255,255,0.7)',
              textDecoration: 'underline',
              cursor: 'pointer',
              letterSpacing: '0.04em',
            }}>
              View Project
            </div>

            {/* Pagination dots - bottom center */}
            <div style={{
              position: 'absolute',
              bottom: 32,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: 8,
            }}>
              {PROJECTS.map((_, j) => (
                <span key={j} style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: j === i ? '#fff' : 'rgba(255,255,255,0.35)',
                  display: 'inline-block',
                  transition: 'background-color 0.3s ease',
                }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
