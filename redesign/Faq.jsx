import { Headline } from './Section.jsx'

// Native <details>: works with the keyboard and without JavaScript.
export default function Faq({ t }) {
  return (
    <section id="faq" className="block faq">
      <div className="wrap faq-grid">
        <Headline lines={t.title} />
        <div data-in="">
          {t.items.map(([question, answer], i) => (
            <details key={i} open={i === 0 || undefined}>
              <summary>
                {question}
                <i aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
