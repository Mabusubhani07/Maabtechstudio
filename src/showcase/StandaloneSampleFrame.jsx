import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react'
import { DESIGN_SAMPLES, PREVIOUS_WORKS } from './showcaseData'

export default function StandaloneSampleFrame({ sample, onNavigatePath }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: '#050609', overflow: 'hidden' }}>
      {sample.externalOnly ? (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'grid',
            placeItems: 'center',
            padding: '2rem',
            background: '#08090d',
          }}
        >
          <img
            src={sample.image}
            alt={sample.title}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.34,
              filter: 'blur(4px)',
            }}
          />
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              maxWidth: '520px',
              width: '100%',
              padding: '2.25rem',
              borderRadius: '22px',
              background: 'rgba(12, 14, 20, 0.86)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              color: '#fff',
              textAlign: 'center',
              boxShadow: '0 28px 70px rgba(0, 0, 0, 0.55)',
            }}
          >
            <div
              style={{
                fontSize: '0.72rem',
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: sample.accent || '#f5c663',
                fontWeight: 700,
                marginBottom: '0.75rem',
              }}
            >
              {sample.section === 'work' ? 'WORK' : 'SAMPLE'} {sample.number} · {sample.category}
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
                fontWeight: 500,
                marginBottom: '0.75rem',
              }}
            >
              {sample.title}
            </h1>
            <p
              style={{
                fontSize: '0.92rem',
                lineHeight: 1.65,
                color: 'rgba(255, 255, 255, 0.78)',
                marginBottom: '1.6rem',
              }}
            >
              {sample.summary}
            </p>
            <a
              href={sample.standaloneUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                padding: '0.9rem 1.8rem',
                borderRadius: '999px',
                background: sample.accent || '#f5c663',
                color: '#0b0907',
                fontWeight: 700,
                fontSize: '0.88rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              <span>Open Live Website</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : (
        <iframe
          src={sample.standaloneUrl}
          title={`${sample.title} — Interactive Website Sample`}
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
            display: 'block',
          }}
          allow="autoplay; fullscreen"
        />
      )}

      {/* Compact scrollable sample switcher bar */}
      <div
        style={{
          position: 'fixed',
          bottom: 12,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 9999,
          maxWidth: 'calc(100vw - 24px)',
          overflowX: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem',
          padding: '0.32rem 0.55rem',
          borderRadius: 999,
          background: 'rgba(10, 12, 18, 0.82)',
          backdropFilter: 'blur(14px)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
          fontFamily: '"Space Grotesk", sans-serif',
        }}
      >
        <button
          type="button"
          onClick={() => onNavigatePath('/samples')}
          style={{
            flex: '0 0 auto',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.28rem 0.65rem',
            borderRadius: 999,
            border: 'none',
            background: 'rgba(255,255,255,0.1)',
            color: '#fff',
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            cursor: 'pointer',
          }}
        >
          <ArrowLeft size={12} aria-hidden="true" />
          <span>Samples</span>
        </button>

        {DESIGN_SAMPLES.map((s) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => onNavigatePath(s.path)}
            title={`Sample ${s.number} · ${s.title}`}
            style={{
              flex: '0 0 auto',
              padding: '0.26rem 0.52rem',
              borderRadius: 999,
              border: 'none',
              background: s.slug === sample.slug ? '#f5c663' : 'transparent',
              color: s.slug === sample.slug ? '#0b0907' : 'rgba(255,255,255,0.75)',
              fontSize: '0.7rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {s.number}
          </button>
        ))}

        <span
          aria-hidden="true"
          style={{
            flex: '0 0 auto',
            width: 1,
            height: 14,
            background: 'rgba(255,255,255,0.22)',
            margin: '0 0.15rem',
          }}
        />

        {PREVIOUS_WORKS.map((s) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => onNavigatePath(s.path)}
            title={`Previous Work ${s.number} · ${s.title}`}
            style={{
              flex: '0 0 auto',
              padding: '0.26rem 0.52rem',
              borderRadius: 999,
              border: 'none',
              background: s.slug === sample.slug ? '#f5c663' : 'transparent',
              color: s.slug === sample.slug ? '#0b0907' : 'rgba(255,255,255,0.75)',
              fontSize: '0.7rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            W{s.number}
          </button>
        ))}

        <a
          href={sample.standaloneUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Open live website in new tab"
          style={{
            flex: '0 0 auto',
            display: 'inline-flex',
            alignItems: 'center',
            padding: '0.28rem 0.45rem',
            color: 'rgba(255,255,255,0.75)',
          }}
        >
          <ExternalLink size={12} aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
