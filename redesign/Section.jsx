export function Label({ children, side }) {
  return (
    <div className="label" data-in="">
      <p>{children}</p>
      {side && <p>{side}</p>}
    </div>
  )
}

// Each line rises from behind its own mask.
export function Headline({ lines }) {
  return (
    <h2 className="h2" data-in="">
      {lines.map((line, i) => (
        <span className="line" key={i} style={{ '--i': i }}>
          <span>{line} </span>
        </span>
      ))}
    </h2>
  )
}

export function Check() {
  return (
    <svg className="check" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3 8.5 3.2 3.2L13 4.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
