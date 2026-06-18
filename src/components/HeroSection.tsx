import Image from 'next/image'

const DELAYS = ['0.1s', '0.25s', '0.4s']
const WORDS = ['DESIGN', 'LOVE', 'THINGS'] as const

export default function HeroSection() {
  return (
    <div
      data-section-id="hero"
      style={{
        width: '100vw',
        height: '100vh',
        minHeight: '900px',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: '144px',
      }}
    >
      {/* Background photo */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <Image
          src="/images/hero-portrait.webp"
          alt="Hero background"
          fill
          style={{ objectFit: 'cover' }}
          priority
        />
      </div>

      {/* Sub-header row */}
      <div
        style={{
          position: 'absolute',
          top: '16px',
          left: 0,
          right: 0,
          padding: '0 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 700, fontSize: '12px', color: '#fffffb' }}>
            Reasonating Reality
          </span>
          <span style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 300, fontSize: '12px', color: '#fffffb' }}>
            A full service marketing agency
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '2px' }}>
          <span style={{ fontFamily: 'var(--font-montserrat)', fontSize: '12px', color: '#fffffb' }}>
            Based in CHENGDU
          </span>
          <span style={{ fontFamily: 'var(--font-montserrat)', fontSize: '12px', color: '#fffffb' }}>
            CST. 2023
          </span>
        </div>
      </div>

      {/* Giant headline */}
      {WORDS.map((word, i) => (
        <div
          key={word}
          className="animate-fade-up"
          style={{
            mixBlendMode: 'overlay',
            animationDelay: DELAYS[i],
            width: '100%',
            textAlign: 'center',
            lineHeight: 1,
            zIndex: 1,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-montserrat)',
              fontWeight: 700,
              fontSize: 'clamp(140px, 16vw, 230px)',
              lineHeight: 1,
              color: '#fffffb',
              display: 'block',
            }}
          >
            {word}
          </span>
        </div>
      ))}

      {/* Bottom-left */}
      <div
        style={{
          position: 'absolute',
          bottom: '88px',
          left: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          zIndex: 10,
        }}
      >
        {['Only.', 'From us to you.', 'Always responsive.'].map((line) => (
          <span
            key={line}
            style={{
              fontFamily: 'var(--font-montserrat)',
              fontWeight: 600,
              fontSize: '25.92px',
              color: '#fffffb',
              lineHeight: 1,
            }}
          >
            {line}
          </span>
        ))}
      </div>

      {/* Bottom center */}
      <div
        style={{
          position: 'absolute',
          bottom: '88px',
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          zIndex: 10,
          whiteSpace: 'nowrap',
        }}
      >
        <span style={{ fontFamily: 'var(--font-inter)', fontSize: '14px', color: '#fffffb' }}>
          Led by visionary founders Bysir and Merry
        </span>
        <span style={{ fontFamily: 'var(--font-inter)', fontSize: '14px', color: '#fffffb' }}>
          It&apos;s a lifestyle, an experience, a story. At CREGHT
        </span>
      </div>

      {/* Bottom right — slide counter */}
      <div
        style={{
          position: 'absolute',
          bottom: '88px',
          right: '24px',
          zIndex: 10,
        }}
      >
        <span style={{ fontFamily: 'var(--font-montserrat)', fontSize: '14px', color: '#fffffb' }}>
          1 / 2
        </span>
      </div>
    </div>
  )
}
