import Picture from './Picture.jsx'
import { Headline, Label } from './Section.jsx'

const SIZES = '(min-width: 1024px) 384px, (min-width: 640px) 440px, 90vw'

export default function About({ t }) {
  return (
    <section id="about" className="block about">
      <div className="wrap">
        <Label side="40.7821° N, 72.3442° E / ANDIJON">{t.label}</Label>
        <Headline lines={t.title} />

        {/* The story in one picture: two cities on one straight line. */}
        <div className="latitude" data-in="" aria-hidden="true">
          <span>New York</span>
          <i />
          <span>{t.andijan}</span>
        </div>

        <div className="about-grid">
          <p className="lead" data-in="">{t.text}</p>
          <Picture name="about" alt={t.photoAlt} sizes={SIZES} height={1199} data-in="" style={{ '--i': 1 }} />
          <ol className="about-list" data-in="" style={{ '--i': 2 }}>
            {t.list.map((item, i) => (
              <li key={i}>
                <span>0{i + 1}</span>
                {item}
              </li>
            ))}
          </ol>
        </div>

        <dl className="stats">
          {t.stats.map(([number, suffix, text], i) => (
            <div key={i} data-in="" style={{ '--i': i }}>
              <dt>{text}</dt>
              <dd>
                <span data-count={number}>{number}</span>
                {suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
