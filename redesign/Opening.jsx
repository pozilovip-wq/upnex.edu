// The 2.8 s opening: a dotted map, the Andijan → New York flight line, then the
// black screen splits along that line. Pure CSS timeline (see redesign.css); the
// small script in index.html decides whether it plays and lets visitors skip it.
import DOTS from './mapDots.js'

// Map window: longitude -105…105, latitude 80…-55 (x = longitude, y = -latitude).
const VIEW = '-105 -80 210 135'
const A = '72.34 -40.78' // Andijan
const N = '-74 -40.71' // New York
const CONTROL = '-0.83 -100' // midway, so the flight moves evenly west
const ARC = `M${A}Q${CONTROL} ${N}`

// The two halves of the black screen, cut along the latitude line and the arc.
const TOP = `M-420 -420H420V-40.78H72.34Q${CONTROL} ${N}H-420Z`
const BOTTOM = `M-420 -40.71H-74Q${CONTROL} ${A}H420V420H-420Z`

function Half({ side, shape }) {
  return (
    <svg className={`op-half op-${side}`} viewBox={VIEW} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <path className="op-black" d={shape} />
      <path className="op-latitude" d="M-420 -40.71H-74M72.34 -40.78H420" />
      <path className="op-edge" d={ARC} />
    </svg>
  )
}

export default function Opening({ t }) {
  return (
    <div className="opening">
      <Half side="top" shape={TOP} />
      <Half side="bottom" shape={BOTTOM} />

      <div className="op-stage" aria-hidden="true">
        {/* four waves, each its own layer, so the graphics chip can fade them */}
        <div className="op-map">
          {[0, 3, 6, 9].map((from, wave) => (
            <svg key={wave} viewBox={VIEW} style={{ '--i': wave }}>
              <path d={DOTS.slice(from, from + 3).join('')} />
            </svg>
          ))}
        </div>
        <div className="op-arc">
          <svg viewBox={VIEW}>
            <path d={ARC} />
          </svg>
        </div>
        <svg className="op-points" viewBox={VIEW}>
          <circle className="op-pulse op-pulse-a" cx="72.34" cy="-40.78" r="2" />
          <path className="op-city op-city-a" d={`M${A}h0`} />
          <circle className="op-pulse op-pulse-n" cx="-74" cy="-40.71" r="2" />
          <path className="op-city op-city-n" d={`M${N}h0`} />
        </svg>
        <svg className="op-plane" viewBox="-4 -4 8 8">
          <path d="M3.4 0 -2.8 -2.7 -1.3 0 -2.8 2.7Z" />
        </svg>
        <span className="op-label op-label-a">ANDIJON 40.78° N</span>
        <span className="op-label op-label-n">NEW YORK 40.71° N</span>
      </div>

      <button type="button" className="op-skip">
        {t.skip}
      </button>
    </div>
  )
}
