import { useRef } from 'react'
import { Check, Headline, Label } from './Section.jsx'
import { PLACES, USA_DOTS } from './usaMap.js'
import { useScrollIn } from './useMotion.js'

// The flight line: each step owns the piece of line that leads to the next one.
function drawLine(section, height) {
  const at = height * 0.6
  section.querySelectorAll('.step').forEach((step) => {
    const box = step.querySelector('.step-line').getBoundingClientRect()
    step.classList.toggle('is-on', box.top <= at)
    if (!step.nextElementSibling) return
    const p = Math.min(1, Math.max(0, (at - box.top) / box.height))
    step.querySelector('.step-line b').style.transform = `scaleY(${p})`
    const tip = step.querySelector('.step-line svg')
    tip.style.transform = `translateY(${p * box.height}px)`
    tip.style.opacity = p > 0 && p < 1 ? 1 : 0
  })
}

function Profile({ t }) {
  return (
    <div className="p-sheet p-profile">
      <p className="p-name">{t.name}</p>
      {t.rows.map(([label, value], i) => (
        <p className="p-row" key={i} style={{ '--n': i }}>
          <span>{label}</span>
          <strong>{value}</strong>
          <Check />
        </p>
      ))}
      <i className="p-scan" />
    </div>
  )
}

const EMOJI = {
  newYork: '🗽',
  pennsylvania: '🔔',
  indiana: '🏎️',
  chicago: '🏙️',
  losAngeles: '🌴',
  california: '🌉',
  miami: '🦩',
  missouri: '⚾',
  mississippi: '⛴️',
  more: '🇺🇸',
}

// Places instead of schools: partner university names never appear on the site.
function Admission({ t, places }) {
  return (
    <div className="p-admission">
      <div className="p-tiles">
        {places.map(([id, name], i) => (
          <span key={id} style={{ '--n': i }}>
            <i />
            <em>{EMOJI[id]}</em>
            <b>{name}</b>
          </span>
        ))}
      </div>
      <p>{t.done}</p>
    </div>
  )
}

function Visa({ t }) {
  return (
    <div className="p-visa">
      <div className="p-paper">
        <strong>{t.sheet}</strong>
        {t.papers.map((paper, i) => (
          <p key={i}>
            <Check />
            {paper}
          </p>
        ))}
        <span className="p-ink">{t.ready}</span>
      </div>
      <svg className="p-stamper" viewBox="0 0 80 90" aria-hidden="true">
        <path d="M40 4a16 16 0 0 1 16 16c0 12-8 18-8 34h18a8 8 0 0 1 8 8v12H6V62a8 8 0 0 1 8-8h18c0-16-8-22-8-34A16 16 0 0 1 40 4Z" fill="#71717a" />
        <path d="M10 78h60v8H10z" fill="#27272a" />
      </svg>
    </div>
  )
}

// One flight from Andijan to New York, then planes spread from there at one speed.
const [HUB_X, HUB_Y] = PLACES.newYork
const SPEED = 170 // map units per second
const LABELS = {
  newYork: [9, -5, 'start', 'NY'],
  pennsylvania: [4, 15, 'start', 'PA'],
  indiana: [-2, 17, 'start', 'IN'],
  chicago: [-4, -9, 'end', 'CHI'],
  losAngeles: [9, 9, 'start', 'LA'],
  california: [9, -4, 'start', 'CA'],
  miami: [-9, 4, 'end', 'MIA'],
  missouri: [-9, 5, 'end', 'MO'],
  mississippi: [-9, 4, 'end', 'MS'],
}
const degrees = (y, x) => (Math.atan2(y, x) * 180) / Math.PI
const ROUTES = Object.keys(LABELS).slice(1).map((id) => {
  const dx = PLACES[id][0] - HUB_X
  const dy = PLACES[id][1] - HUB_Y
  const length = Math.hypot(dx, dy)
  const [bx, by] = id === 'miami' ? [15, 0] : [0, -length * 0.2] // how far the route bends
  const from = degrees(dy + 4 * by, dx + 4 * bx)
  const turn = ((degrees(dy - 4 * by, dx - 4 * bx) - from + 540) % 360) - 180
  return {
    id,
    d: `M${HUB_X} ${HUB_Y}q${dx / 2 + 2 * bx} ${dy / 2 + 2 * by} ${dx} ${dy}`,
    style: {
      '--x': `${dx}px`,
      '--y': `${dy}px`,
      '--bx': `${bx}px`,
      '--by': `${by}px`,
      '--from': `${from}deg`,
      '--to': `${from + turn}deg`,
      '--t': `${(length / SPEED).toFixed(2)}s`,
    },
  }
})

function Arrival({ t, places }) {
  const names = Object.fromEntries(places)
  return (
    <div className="p-arrival">
      <svg className="p-usa" viewBox="0 0 400 280" aria-hidden="true">
        <path d={USA_DOTS} />
      </svg>
      {/* its own svg, so the growing circle is measured from the panel in every browser */}
      <svg className="p-routes" viewBox="0 0 400 280" aria-hidden="true">
        {ROUTES.map(({ id, d }) => (
          <path key={id} d={d} />
        ))}
      </svg>
      <svg viewBox="0 0 400 280" aria-hidden="true">
        <path className="p-long" d={`M366 58Q328 38 ${HUB_X} ${HUB_Y}`} />
        <g className="p-home">
          <path className="p-dot" d="M366 58h0" />
          <text x="366" y="77" textAnchor="middle">
            {t.from}
          </text>
        </g>
        {Object.entries(LABELS).map(([id, [x, y, anchor, code]], i) => {
          const [px, py] = PLACES[id]
          return (
            <g key={id} className={i ? 'p-place' : 'p-place p-hub'} style={i ? ROUTES[i - 1].style : undefined}>
              <path className="p-dot" d={`M${px} ${py}h0`} />
              <text className="p-full" x={px + x} y={py + y} textAnchor={anchor}>
                {names[id]}
              </text>
              <text className="p-code" x={px + x} y={py + y} textAnchor={anchor}>
                {code}
              </text>
            </g>
          )
        })}
        {ROUTES.map(({ id, style }) => (
          <g key={id} transform={`translate(${HUB_X} ${HUB_Y})`}>
            <g className="p-jet" style={style}>
              <g>
                <path d="M6 0-5-4.500-2.500 0-5 4.500Z" />
              </g>
            </g>
          </g>
        ))}
      </svg>
      <div className="p-fly">
        <div className="p-page">
          <i />
        </div>
      </div>
    </div>
  )
}

const PANELS = [Profile, Admission, Visa, Arrival]

export default function Process({ t }) {
  const ref = useRef(null)
  useScrollIn(ref, drawLine)

  return (
    <section id="process" className="block process" ref={ref}>
      <div className="wrap">
        <Label>{t.label}</Label>
        <Headline lines={t.title} />
        <ol className="steps">
          {t.steps.map((step, i) => {
            const Panel = PANELS[i]
            return (
              <li className="step is-on" key={i}>
                <div className="step-text">
                  <h3>
                    <span>{i + 1}</span>
                    {step.title}
                  </h3>
                  <p>{step.text}</p>
                </div>
                <div className="step-line" aria-hidden="true">
                  <b />
                  <i />
                  <svg width="22" height="22" viewBox="-5 -5 10 10">
                    <path d="M0 4.4-3.4-3.4 0-1.7 3.4-3.4Z" fill="#fff" />
                  </svg>
                </div>
                <div className={`panel panel-${i + 1}`} data-play="" aria-hidden="true">
                  <span className="sample">{t.sample}</span>
                  <Panel t={step.panel} places={t.places} />
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
