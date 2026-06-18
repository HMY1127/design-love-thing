import Image from 'next/image'

const DELAYS = ['0.1s', '0.25s', '0.4s']
const WORDS = ['DESIGN', 'LOVE', 'THINGS'] as const

export default function HeroSection() {
  return (
    <div
      data-section-id="hero"
      style={{
        width: '100vw', height: '100vh', minHeight: 900,
        position: 'relative', overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}
    >
      {/* Background photo */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <Image src="/images/hero-portrait.webp" alt="" fill style={{ objectFit: 'cover', objectPosition: '50% 30%' }} priority />
      </div>

      {/* Headline — mix-blend overlay creates cut-out on light streak */}
      <div style={{ position: 'relative', zIndex: 1, width: '100%', lineHeight: 0.9, paddingTop: 50 }}>
        {WORDS.map((word, i) => (
          <div key={word} className="animate-fade-up" style={{
            mixBlendMode: 'overlay', animationDelay: DELAYS[i],
            textAlign: 'center', lineHeight: 0.95,
          }}>
            <span style={{
              fontFamily: 'var(--font-montserrat)', fontWeight: 700,
              fontSize: 'clamp(120px, 16vw, 230px)',
              color: '#fffffb', display: 'block', lineHeight: 0.95,
            }}>{word}</span>
          </div>
        ))}
      </div>

      {/* Bottom band */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        padding: '0 24px 32px', zIndex: 10,
      }}>
        {/* Left — taglines */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {['Only.', 'From us to you.', 'Always responsive.'].map(line => (
            <span key={line} style={{
              fontFamily: 'var(--font-montserrat)', fontWeight: 600,
              fontSize: 22, color: '#fffffb', lineHeight: 1,
            }}>{line}</span>
          ))}
        </div>

        {/* Center — founders + tagline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'center', textAlign: 'center' }}>
          <span style={{ fontFamily: 'var(--font-inter)', fontSize: 12, color: '#fffffb', opacity: 0.8 }}>
            Led by visionary founders Bysir and Merry
          </span>
          <span style={{ fontFamily: 'var(--font-inter)', fontSize: 12, color: '#fffffb', opacity: 0.7 }}>
            It&apos;s a lifestyle, an experience, a story. At CREGHT
          </span>
        </div>

        {/* Right — slide counter */}
        <span style={{ fontFamily: 'var(--font-montserrat)', fontSize: 13, color: '#fffffb' }}>1 / 2</span>
      </div>
    </div>
  )
}
