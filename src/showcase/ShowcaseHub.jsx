import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { DESIGN_SAMPLES, PREVIOUS_WORKS } from './showcaseData'

function ShowcaseCard({ site, badgePrefix, onNavigatePath }) {
  const handleOpen = () => {
    if (site.externalOnly) {
      window.open(site.standaloneUrl, '_blank', 'noopener,noreferrer')
    } else {
      onNavigatePath(site.path)
    }
  }

  return (
    <article
      className="mxv-card"
      style={{ '--mxv-accent': site.accent, '--mxv-glow': site.glow }}
      onClick={handleOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleOpen()
        }
      }}
    >
      <div className="mxv-card__stage">
        <img src={site.image} alt={site.title} loading="lazy" />
        <div className="mxv-card__flare" />
        <span className="mxv-card__badge">
          {badgePrefix} {site.number} · {site.category}
        </span>
        <div className="mxv-card__play-hint">
          <div className="mxv-card__play-orb">
            <ArrowUpRight size={22} aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="mxv-card__body">
        <div className="mxv-card__top">
          <h3 className="mxv-card__title">{site.title}</h3>
          <span className="mxv-card__cat">Visit Website →</span>
        </div>
        <p className="mxv-card__desc">{site.summary}</p>
        <div className="mxv-card__tags">
          {site.vfxTags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default function ShowcaseHub({ onNavigatePath }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="mxv-root mxv-hub">
      <header className="mxv-hud">
        <div className="mxv-hud__group">
          <button
            type="button"
            className="mxv-pill"
            onClick={() => onNavigatePath('/')}
          >
            <ArrowLeft size={13} aria-hidden="true" />
            <span>Back to Maab Tech Studio</span>
          </button>
        </div>

        <div className="mxv-hud__group">
          <button
            type="button"
            className="mxv-pill"
            onClick={() => scrollToSection('samples-section')}
          >
            <span>Samples</span>
          </button>
          <button
            type="button"
            className="mxv-pill mxv-pill--gold"
            onClick={() => scrollToSection('previous-works-section')}
          >
            <span>Previous Works</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="mxv-hub__inner">
        <div className="mxv-hub__hero">
          <h1 className="mxv-hub__title">
            A Few Samples of How We Design.
          </h1>
          <p className="mxv-hub__sub">
            A glimpse into how Maab Tech Studio crafts creative web work — alongside live websites delivered for real businesses.
          </p>
        </div>

        {/* Section 1: Creative Samples */}
        <section id="samples-section" className="mxv-section-block" aria-labelledby="samples-heading">
          <div className="mxv-section-head">
            <div>
              <span className="mxv-section-kicker">01 · Studio Craft</span>
              <h2 id="samples-heading" className="mxv-section-title">
                Samples
              </h2>
            </div>
            <p className="mxv-section-desc">
              Interactive concepts, 3D storefronts, and scroll-driven experiences showcasing our design craft.
            </p>
          </div>

          <div className="mxv-hub__grid">
            {DESIGN_SAMPLES.map((site) => (
              <ShowcaseCard
                key={site.id}
                site={site}
                badgePrefix="SAMPLE"
                onNavigatePath={onNavigatePath}
              />
            ))}
          </div>
        </section>

        {/* Section 2: Previous Works */}
        <section
          id="previous-works-section"
          className="mxv-section-block mxv-section-block--works"
          aria-labelledby="previous-works-heading"
        >
          <div className="mxv-section-head">
            <div>
              <span className="mxv-section-kicker">02 · Live Client Deliveries</span>
              <h2 id="previous-works-heading" className="mxv-section-title">
                Previous Works
              </h2>
            </div>
            <p className="mxv-section-desc">
              Production websites built and launched for local brands, studios, academies, and businesses across India.
            </p>
          </div>

          <div className="mxv-hub__grid">
            {PREVIOUS_WORKS.map((site) => (
              <ShowcaseCard
                key={site.id}
                site={site}
                badgePrefix="WORK"
                onNavigatePath={onNavigatePath}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
