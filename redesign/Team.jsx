import Picture from './Picture.jsx'
import { Headline } from './Section.jsx'

const SIZES = '(min-width: 768px) 588px, 90vw'

export default function Team({ t }) {
  return (
    <section id="team" className="block white team">
      <div className="wrap">
        <Headline lines={t.title} />
        <ul className="people">
          {t.people.map((person, i) => (
            <li key={person.id} data-in="" style={{ '--i': i }}>
              {/* the grey copy on top fades away on hover */}
              <div className="portrait">
                <Picture name={person.id} alt={person.alt} sizes={SIZES} />
                <Picture name={person.id} alt="" sizes={SIZES} className="grey" />
              </div>
              <h3>{person.name}</h3>
              <p className="role">{person.role}</p>
              <p>{person.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
