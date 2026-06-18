'use client';
import Image from 'next/image';

export default function SiteFooter() {
  return (
    <footer
      data-section-id="footer"
      style={{
        backgroundColor: '#fff',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '40px 12px',
      }}
    >
      {/* Top links row */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        width: '100%',
        maxWidth: 1416,
        margin: '0 auto',
      }}>
        {(['Call', 'Email', 'TIKTOK'] as const).map((label) => (
          <a
            key={label}
            href="#"
            style={{
              fontFamily: 'var(--font-inter), sans-serif',
              fontSize: 14,
              color: '#000',
              textDecoration: 'underline',
              letterSpacing: '0.04em',
            }}
          >
            {label}
          </a>
        ))}
      </div>

      {/* Center block: wordmark + portrait + tagline */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 24,
        flex: 1,
        justifyContent: 'center',
      }}>
        {/* Giant Creght wordmark */}
        <h2 style={{
          fontFamily: 'var(--font-montserrat), sans-serif',
          fontWeight: 700,
          fontSize: 'clamp(80px, 12vw, 160px)',
          color: '#000',
          lineHeight: 0.9,
          letterSpacing: '-4px',
          margin: 0,
          textAlign: 'center',
        }}>
          Creght
        </h2>

        {/* Portrait */}
        <div style={{
          position: 'relative',
          width: 'clamp(160px, 18vw, 260px)',
          aspectRatio: '188 / 235',
          borderRadius: 12,
          overflow: 'hidden',
        }}>
          <Image
            src="/images/footer-portrait.webp"
            alt="Creght team"
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>

        {/* Tagline */}
        <p style={{
          fontFamily: 'var(--font-inter), sans-serif',
          fontWeight: 600,
          fontSize: 'clamp(12px, 1.2vw, 16px)',
          color: '#000',
          textAlign: 'center',
          maxWidth: 480,
          margin: 0,
          lineHeight: 1.5,
        }}>
          Visualize a path where your time and money are not just spent, but invested.
        </p>
      </div>

      {/* Bottom support line */}
      <div style={{
        textAlign: 'center',
        fontFamily: 'var(--font-inter), sans-serif',
        fontSize: 11,
        color: '#999',
        paddingBottom: 8,
      }}>
        技术支持：Creght
      </div>
    </footer>
  );
}
