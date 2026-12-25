import { useRef } from 'react'
import { useScrollIn } from './useMotion.js'

// Words go from grey to white as the line moves up the screen.
function light(section, height) {
  const words = section.querySelectorAll('.word')
  const box = section.querySelector('p').getBoundingClientRect()
  const p = (height * 0.85 - box.top) / (height * 0.45)
  words.forEach((word, i) => {
    word.style.opacity = 0.4 + 0.6 * Math.min(1, Math.max(0, p * (words.length + 0.5) - i))
  })
}

export default function Quote({ t }) {
  const ref = useRef(null)
  useScrollIn(ref, light)

  return (
    <section className="quote" ref={ref}>
      <div className="wrap">
        <p>
          {t.lines.map((line, i) => (
            <span className="quote-line" key={i}>
              {line.split(' ').map((word, n) => (
                <span key={n}>
                  <span className="word">{word}</span>{' '}
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
