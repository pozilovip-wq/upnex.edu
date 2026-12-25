import { useState } from 'react'
import { Arrow } from './Hero.jsx'
import { Headline } from './Section.jsx'
import { telegramLink } from './translations.js'

// Nothing is stored or sent from here: the answers only go into the Telegram message.
export default function Match({ t }) {
  const [picked, setPicked] = useState([null, null, null])
  const answers = t.questions.map(([question, options], i) => `${question}: ${picked[i] === null ? '-' : options[picked[i]]}`)
  const href = telegramLink([t.hello, ...answers].join('\n'))

  return (
    <section id="match" className="block match">
      <div className="wrap match-grid">
        <div>
          <Headline lines={t.title} />
          <p className="lead" data-in="">{t.text}</p>
        </div>
        <div className="match-form" data-in="">
          {t.questions.map(([question, options], i) => (
            <fieldset key={i}>
              <legend>{question}</legend>
              <div className="options">
                {options.map((option, n) => (
                  <label key={n}>
                    <input
                      type="radio"
                      name={`match-${i}`}
                      checked={picked[i] === n}
                      onChange={() => setPicked(picked.map((old, at) => (at === i ? n : old)))}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <a className="btn btn-light" href={href} target="_blank" rel="noopener noreferrer">
            {t.send}
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}
