import HeroVideo from './HeroVideo.jsx'
import { CONSULT_LINK } from './translations.js'

export function Arrow() {
  return (
    <svg className="arrow" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path d="M3 9h11M10 4.5 14.5 9 10 13.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Hero({ t }) {
  return (
    <section id="home" className="hero">
      <HeroVideo alt={t.photoAlt} />

      <div className="hero-inner">
        <div>
          <p className="hero-route hero-rise">
            Andijon
            <svg width="28" height="10" viewBox="0 0 28 10" aria-hidden="true">
              <path d="M1 5h25M22 1.5 26 5l-4 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            New York
          </p>
          <h1 className="hero-title">
            <span className="line">
              <span>We are UPNEX.</span>
            </span>{' '}
            <span className="line">
              <span>You gonna be next?</span>
            </span>
          </h1>
        </div>

        <div className="hero-bottom">
          <p className="hero-sub hero-rise" style={{ '--d': '70ms' }}>
            {t.heroSub}
          </p>
          <div className="hero-actions hero-rise" style={{ '--d': '140ms' }}>
            <a className="btn btn-blue" href={CONSULT_LINK} target="_blank" rel="noopener noreferrer">
              {t.cta}
              <Arrow />
            </a>
            <a className="btn btn-ghost" href="#process">
              {t.how}
            </a>
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#process" aria-label={t.scroll}>
        <span>
          <i />
        </span>
      </a>
    </section>
  )
}
