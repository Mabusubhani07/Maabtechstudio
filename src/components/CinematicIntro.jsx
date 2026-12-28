import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Unskippable 3-Act Tactile Editorial Cinema Intro (~10.4s) for Maab Tech Studio.
 * Zero AI sci-fi clichés, zero glassmorphism, zero sample previews, zero skip/progress clutter.
 *
 *  - Act I  (0.0s -> 3.3s): Warm Khadi Paper & Drafting Grid ("NOT A TEMPLATE. NOT A COPY.")
 *  - Act II (3.3s -> 6.8s): Terracotta Modernist Poster & Giant Kinetic Outlines ("DESIGNED TO BE FELT.")
 *  - Act III (6.5s -> 10.4s): Physical Ivory Gallery Welcome Board -> Left & Right Studio Doors Open
 */
export default function CinematicIntro({ onRevealStart, onComplete }) {
  const prefersReducedMotion = useReducedMotion()
  const rootRef = useRef(null)
  const hasExitedRef = useRef(false)
  const [isExiting, setIsExiting] = useState(false)

  // Lock page scrolling during the unskippable intro, always unlock cleanly on exit
  useEffect(() => {
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [])

  // Respect prefers-reduced-motion accessibility setting
  useEffect(() => {
    if (!prefersReducedMotion) return
    onRevealStart?.()
    onComplete?.()
  }, [prefersReducedMotion, onRevealStart, onComplete])

  // Finale: Welcome Board glides up and Studio Doors part Left & Right into the live Hero
  const triggerExit = useCallback(() => {
    if (hasExitedRef.current) return
    hasExitedRef.current = true
    setIsExiting(true)

    const root = rootRef.current
    if (!root) {
      onRevealStart?.()
      onComplete?.()
      return
    }

    const board = root.querySelector('.cine-board')
    const leftDoor = root.querySelector('.cine-door--left')
    const rightDoor = root.querySelector('.cine-door--right')

    const exitTl = gsap.timeline({
      onComplete: () => onComplete?.(),
    })

    exitTl
      .to(
        board,
        {
          y: -48,
          scale: 0.96,
          opacity: 0,
          duration: 0.55,
          ease: 'power3.in',
        },
        0
      )
      .add(() => {
        onRevealStart?.()
      }, 0.32)
      .to(leftDoor, { xPercent: -102, duration: 1.05, ease: 'power4.inOut' }, 0.25)
      .to(rightDoor, { xPercent: 102, duration: 1.05, ease: 'power4.inOut' }, 0.25)
  }, [onComplete, onRevealStart])

  // Master 4-Act Editorial Director's Timeline (~13.8s total)
  useEffect(() => {
    if (prefersReducedMotion) return
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      // Act I refs
      const act1 = root.querySelector('.cine-act--1')
      const vLines = act1.querySelectorAll('.cine-draft-v')
      const hLines = act1.querySelectorAll('.cine-draft-h')
      const a1Tag = act1.querySelector('.cine-a1__tag')
      const a1Lines = act1.querySelectorAll('.cine-a1__line')
      const a1Note = act1.querySelector('.cine-a1__note')

      // Act II refs
      const act2 = root.querySelector('.cine-act--2')
      const mqRows = act2.querySelectorAll('.cine-marquee__row')
      const a2Kicker = act2.querySelector('.cine-a2__kicker')
      const a2Words = act2.querySelectorAll('.cine-a2__word')
      const a2Underline = act2.querySelector('.cine-a2__underline')

      // Welcome Board (Asymmetric Architectural Board) refs
      const act4 = root.querySelector('.cine-act--4')
      const board = act4.querySelector('.cine-board')
      const stampSvg = act4.querySelector('.cine-board__stamp-svg')
      const welcomeWord = act4.querySelector('.cine-board__welcome')
      const welcomeTo = act4.querySelector('.cine-board__to')
      const ribbon = act4.querySelector('.cine-board__ribbon')
      const boardMeta = act4.querySelectorAll('.cine-board__topmeta, .cine-board__foot')

      // Initial states
      gsap.set(vLines, { scaleY: 0 })
      gsap.set(hLines, { scaleX: 0 })
      gsap.set([a1Tag, a1Note], { y: 18, opacity: 0 })
      gsap.set(a1Lines, { yPercent: 112 })

      gsap.set(act2, { autoAlpha: 1 })
      gsap.set(a2Kicker, { y: 16, opacity: 0 })
      gsap.set(a2Words, { yPercent: 115 })
      gsap.set(a2Underline, { scaleX: 0 })

      gsap.set(act4, { autoAlpha: 0 })
      gsap.set(board, { y: 46, scale: 0.94, opacity: 0 })
      gsap.set([welcomeWord, welcomeTo], { yPercent: 115 })
      gsap.set(ribbon, { clipPath: 'inset(0% 100% 0% 0%)' })
      gsap.set(boardMeta, { y: 14, opacity: 0 })

      gsap.to(stampSvg, { rotation: 360, duration: 16, repeat: -1, ease: 'none' })

      const tl = gsap.timeline()

      // =====================================================================
      // ACT I (0.0s -> 3.35s): Warm Khadi Paper & Drafting Grid
      // =====================================================================
      tl.to(vLines, { scaleY: 1, duration: 0.85, stagger: 0.08, ease: 'power3.inOut' }, 0.05)
        .to(hLines, { scaleX: 1, duration: 0.85, stagger: 0.08, ease: 'power3.inOut' }, 0.12)
        .to(a1Tag, { y: 0, opacity: 1, duration: 0.58, ease: 'power3.out' }, 0.35)
        .to(a1Lines, { yPercent: 0, duration: 0.88, stagger: 0.16, ease: 'power4.out' }, 0.48)
        .to(a1Note, { y: 0, opacity: 1, duration: 0.68, ease: 'power3.out' }, 1.05)
        // Hold for comfortable reading, then crisp horizontal wipe revealing Act II underneath
        .to(
          act1,
          {
            clipPath: 'inset(0% 0% 0% 100%)',
            duration: 0.82,
            ease: 'power4.inOut',
          },
          2.95
        )
        .set(act1, { autoAlpha: 0 }, 3.8)

      // =====================================================================
      // ACT II (3.15s -> 6.8s): Terracotta Modernist Poster + Kinetic Outlines
      // =====================================================================
      tl.fromTo(
        mqRows[0],
        { xPercent: 0 },
        { xPercent: -14, duration: 4.2, ease: 'none' },
        3.0
      )
        .fromTo(
          mqRows[1],
          { xPercent: -14 },
          { xPercent: 0, duration: 4.2, ease: 'none' },
          3.0
        )
        .fromTo(
          mqRows[2],
          { xPercent: -4 },
          { xPercent: -18, duration: 4.2, ease: 'none' },
          3.0
        )
        .to(a2Kicker, { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }, 3.35)
        .to(a2Words, { yPercent: 0, duration: 0.85, stagger: 0.14, ease: 'power4.out' }, 3.48)
        .to(a2Underline, { scaleX: 1, duration: 0.72, ease: 'power3.out' }, 4.05)
        // Hold comfortably, then dramatic upward curtain wipe revealing the Welcome Board
        .to(
          act2,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.84,
            ease: 'power4.inOut',
          },
          6.35
        )
        .set(act2, { autoAlpha: 0 }, 7.22)

      // =====================================================================
      // WELCOME BOARD (6.55s -> 10.4s): Asymmetric Architectural Welcome Board
      // =====================================================================
      tl.set(act4, { autoAlpha: 1 }, 6.35)
        .to(board, { y: 0, scale: 1, opacity: 1, duration: 0.88, ease: 'power4.out' }, 6.62)
        .to(welcomeWord, { yPercent: 0, duration: 0.82, ease: 'power4.out' }, 6.88)
        .to(welcomeTo, { yPercent: 0, duration: 0.72, ease: 'power4.out' }, 7.02)
        .to(
          ribbon,
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.78, ease: 'power4.inOut' },
          7.22
        )
        .to(boardMeta, { y: 0, opacity: 1, duration: 0.65, stagger: 0.12, ease: 'power3.out' }, 7.5)
        // Generous reading hold on the Welcome Board, then open the studio doors
        .add(() => {
          triggerExit()
        }, 10.35)
    }, root)

    return () => ctx.revert()
  }, [prefersReducedMotion, triggerExit])

  if (prefersReducedMotion) return null

  return (
    <div
      ref={rootRef}
      className={`cine-intro ${isExiting ? 'is-exiting' : ''}`}
      aria-hidden="true"
    >
      {/* Left & Right Studio Doors (part cleanly at the end) */}
      <div className="cine-door cine-door--left" aria-hidden="true" />
      <div className="cine-door cine-door--right" aria-hidden="true" />

      {/* ACT IV: Asymmetric Architectural Welcome Board */}
      <section className="cine-act cine-act--4" aria-label="Welcome Board">
        <div className="cine-board">
          <div className="cine-board__spine" aria-hidden="true">
            <span className="cine-board__spine-label">Bengaluru · 2026</span>

            <div className="cine-board__stamp">
              <svg className="cine-board__stamp-svg" viewBox="0 0 120 120">
                <defs>
                  <path
                    id="cineStampCircle"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text className="cine-board__stamp-text">
                  <textPath href="#cineStampCircle">
                    MAAB TECH STUDIO · WEB &amp; SOFTWARE ·
                  </textPath>
                </text>
              </svg>
              <span className="cine-board__stamp-m">M</span>
            </div>
          </div>

          <div className="cine-board__main">
            <span className="cine-board__bg-m" aria-hidden="true">M</span>

            <div className="cine-board__topmeta">
              <span>Maab Tech Studio</span>
              <span>Web · Software · Craft</span>
            </div>

            <div className="cine-board__headline-wrap">
              <div className="cine-board__welcome-row">
                <div className="cine-mask">
                  <p className="cine-board__welcome">Welcome</p>
                </div>
                <div className="cine-mask">
                  <span className="cine-board__to">to</span>
                </div>
              </div>

              <div className="cine-board__ribbon">
                <h2 className="cine-board__title">Maab Tech Studio</h2>
              </div>
            </div>

            <div className="cine-board__foot">
              <p className="cine-board__copy">
                Thoughtful software, sharp websites, and digital craft built from scratch —
                step inside and explore our work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ACT II: Terracotta Modernist Poster + Kinetic Outline Marquee */}
      <section
        className="cine-act cine-act--2"
        style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        aria-label="Design Philosophy"
      >
        <div className="cine-marquee-bg" aria-hidden="true">
          <div className="cine-marquee__row">SOFTWARE · ARCHITECTURE · MOTION · SYSTEMS ·</div>
          <div className="cine-marquee__row">INTERACTIVE · ENGINEERING · EDITORIAL · WEB ·</div>
          <div className="cine-marquee__row">CRAFT · PRECISION · EXPERIENCE · DIGITAL ·</div>
        </div>

        <div className="cine-a2__center">
          <span className="cine-a2__kicker">Digital Craft</span>
          <div className="cine-mask">
            <p className="cine-a2__word">Designed</p>
          </div>
          <div className="cine-mask">
            <p className="cine-a2__word cine-a2__word--italic">to be</p>
          </div>
          <div className="cine-mask">
            <p className="cine-a2__word">Felt.</p>
          </div>
          <div className="cine-a2__underline" aria-hidden="true" />
        </div>
      </section>

      {/* ACT I: Warm Khadi Paper & Architectural Drafting Grid */}
      <section
        className="cine-act cine-act--1"
        style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        aria-label="Opening Manifesto"
      >
        <div className="cine-draft-grid" aria-hidden="true">
          <span className="cine-draft-v" style={{ left: '20%' }} />
          <span className="cine-draft-v" style={{ left: '50%' }} />
          <span className="cine-draft-v" style={{ left: '80%' }} />
          <span className="cine-draft-h" style={{ top: '24%' }} />
          <span className="cine-draft-h" style={{ top: '50%' }} />
          <span className="cine-draft-h" style={{ top: '76%' }} />
        </div>

        <div className="cine-a1__wrap">
          <span className="cine-a1__tag">Maab Tech Studio</span>
          <div className="cine-mask">
            <p className="cine-a1__line">Not A Template.</p>
          </div>
          <div className="cine-mask">
            <p className="cine-a1__line cine-a1__line--serif">Not A Copy.</p>
          </div>
          <p className="cine-a1__note">
            Every product, interface, and line of code is crafted from a blank page.
          </p>
        </div>
      </section>

      {/* Subtle Tactile Print Grain */}
      <div className="cine-grain" aria-hidden="true" />
    </div>
  )
}
