import { useEffect, useRef, useState } from 'react'

const REEL = 'https://www.instagram.com/reel/'
const base = import.meta.env.BASE_URL
const SIZES = '(min-width: 1024px) 285px, min(74vw, 290px)'
const srcSet = (name, ext) => [360, 640].map((w) => `${base}img/reel-${name}-${w}.${ext} ${w}w`).join(', ')

// Cards are plain links to Instagram. With JavaScript a tap opens the player here instead,
// and nothing from Instagram loads before that tap.
export default function Reels({ t }) {
  const [playing, setPlaying] = useState(null)
  const dialog = useRef(null)
  const row = useRef(null)

  // The covers sit in a swipe row, where Safari may not notice that lazy pictures are needed.
  // Once the page has loaded, ask for them directly.
  useEffect(() => {
    const load = () => row.current?.querySelectorAll('img').forEach((img) => (img.loading = 'eager'))
    if (document.readyState === 'complete') load()
    else window.addEventListener('load', load, { once: true })
    return () => window.removeEventListener('load', load)
  }, [])

  const play = (event, id) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    setPlaying(id)
    dialog.current.showModal()
  }

  return (
    <div className="reels">
      <h3 className="reels-title" data-in="">{t.title}</h3>
      <ul ref={row} data-in="" tabIndex={0} aria-label={t.title}>
        {t.items.map((item) => (
          <li key={item.id}>
            <a href={`${REEL}${item.id}/`} target="_blank" rel="noopener noreferrer" onClick={(event) => play(event, item.id)}>
              <span className="reel-cover">
                <picture>
                  <source type="image/avif" srcSet={srcSet(item.cover, 'avif')} sizes={SIZES} />
                  <img src={`${base}img/reel-${item.cover}-640.webp`} srcSet={srcSet(item.cover, 'webp')} sizes={SIZES} alt="" width="640" height="1138" loading="lazy" decoding="async" />
                </picture>
                <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
                  <circle cx="26" cy="26" r="26" fill="#fff" />
                  <path d="M21 17.500v17l14-8.500Z" fill="#000" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
                </svg>
              </span>
              <b>{item.name}, {item.age}</b>
              <span className="reel-text">{item.text}</span>
              <span className="sr-only">{t.watch}</span>
            </a>
          </li>
        ))}
      </ul>

      {/* closing removes the player, so the video stops */}
      <dialog
        ref={dialog}
        className="player"
        aria-label={t.watch}
        onClose={() => setPlaying(null)}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
      >
        {playing && (
          <div>
            <button type="button" onClick={() => dialog.current.close()} aria-label={t.close}>
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
                <path d="M5 5l12 12M17 5 5 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
            <iframe src={`${REEL}${playing}/embed/`} title={t.watch} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
            <a href={`${REEL}${playing}/`} target="_blank" rel="noopener noreferrer">{t.open}</a>
          </div>
        )}
      </dialog>
    </div>
  )
}
