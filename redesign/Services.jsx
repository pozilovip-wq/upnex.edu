import { Arrow } from './Hero.jsx'
import { Check, Headline, Label } from './Section.jsx'
import { telegramLink } from './translations.js'

const base = import.meta.env.BASE_URL

// The soft light follows a mouse only; touch never triggers it.
function moveLight(event) {
  if (event.pointerType !== 'mouse') return
  const box = event.currentTarget.getBoundingClientRect()
  const light = event.currentTarget.querySelector('.card-light')
  light.style.transform = `translate(${event.clientX - box.left}px, ${event.clientY - box.top}px)`
}

export default function Services({ t }) {
  return (
    <section id="services" className="block services">
      <div className="wrap">
        <Label>{t.label}</Label>
        <Headline lines={t.title} />
        <ul className="cards">
          {t.cards.map((card, i) => (
            <li key={i} data-in="" style={{ '--i': i % 3 }}>
              <article className="card" onPointerMove={moveLight}>
                <img src={`${base}img/card-${i + 1}.webp`} alt="" width="640" height="720" loading="lazy" decoding="async" />
                <span className="card-light" aria-hidden="true" />
                <p className="card-top">
                  <span>UP-0{i + 1}</span>
                  <span className="badge">{card.badge}</span>
                </p>
                <h3>{card.title}</h3>
                <p className="card-text">{card.text}</p>
                <ul className="checks">
                  {card.checks.map((check, n) => (
                    <li key={n}>
                      <Check />
                      {check}
                    </li>
                  ))}
                </ul>
                <a href={telegramLink(card.message)} target="_blank" rel="noopener noreferrer" aria-label={`${card.title}: ${t.ask}`}>
                  {t.ask}
                  <Arrow />
                </a>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
