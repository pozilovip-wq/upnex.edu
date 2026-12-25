import { CONSULT_LINK } from './translations.js'

const base = import.meta.env.BASE_URL
const srcSet = (ext, widths) => widths.map((w) => `${base}img/hero-${w}.${ext} ${w}w`).join(', ')
const PHONE = [480, 960] // the photo is darkened, so 960 stays sharp enough and loads much faster
const ALL = [480, 960, 1600]
// Landscape screens show the photo 118% wide; portrait screens show it by height.
const SIZES = '(min-aspect-ratio: 1/1) 118vw, 75vh'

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
      {/* The photo sits in its own layer so a muted video can replace it later. */}
      <div className="hero-media">
        <picture>
          <source type="image/avif" media="(max-width: 767px)" srcSet={srcSet('avif', PHONE)} sizes={SIZES} />
          <source type="image/webp" media="(max-width: 767px)" srcSet={srcSet('webp', PHONE)} sizes={SIZES} />
          <source type="image/avif" srcSet={srcSet('avif', ALL)} sizes={SIZES} />
          <source type="image/webp" srcSet={srcSet('webp', ALL)} sizes={SIZES} />
          <img src={`${base}img/hero-960.webp`} alt={t.photoAlt} width="960" height="1280" fetchpriority="high" decoding="async" />
        </picture>
      </div>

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
