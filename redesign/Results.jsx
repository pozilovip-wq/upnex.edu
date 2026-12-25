import Reels from './Reels.jsx'
import { Headline, Label } from './Section.jsx'

export default function Results({ t }) {
  return (
    <section id="results" className="block white results">
      <div className="wrap">
        <Label>{t.label}</Label>
        <Headline lines={t.title} />
        <ul className="result-cards">
          {t.cards.map(([number, unit, text], i) => (
            <li key={i} data-in="" style={{ '--i': i }}>
              <h3>
                <b>{number}</b> {unit}
              </h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <Reels t={t.reels} />
        <p className="honest" data-in="">{t.note}</p>
      </div>
    </section>
  )
}
