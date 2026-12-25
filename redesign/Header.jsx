import { useEffect, useRef, useState } from 'react'
import { CONSULT_LINK } from './translations.js'

const asset = (file) => `${import.meta.env.BASE_URL}img/${file}`

export function Brand() {
  return (
    <a className="brand" href="#home">
      <img src={asset('logo-mark.webp')} alt="" width="37" height="34" />
      <span>UPNEX</span>
    </a>
  )
}

export function LanguageSwitch({ lang, setLang, label }) {
  return (
    <div className="lang" role="group" aria-label={label}>
      {['uz', 'en'].map((code) => (
        <button key={code} type="button" aria-pressed={lang === code} onClick={() => setLang(code)}>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export default function Header({ t, lang, setLang }) {
  const [compact, setCompact] = useState(false)
  const menu = useRef(null)

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => menu.current?.close()

  return (
    <header className={`site-header${compact ? ' is-compact' : ''}`}>
      <div className="pill">
        <Brand />
        <nav className="nav" aria-label={t.menu}>
          {t.nav.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <LanguageSwitch lang={lang} setLang={setLang} label={t.language} />
        <a className="btn btn-light header-cta" href={CONSULT_LINK} target="_blank" rel="noopener noreferrer">
          <span className="cta-long">{t.cta}</span>
          <span className="cta-short">{t.ctaShort}</span>
        </a>
        <button
          type="button"
          className="menu-button"
          aria-label={t.openMenu}
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            <path d="M3 7h16M3 15h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <dialog ref={menu} className="menu" aria-label={t.menu}>
        <div className="menu-top">
          <span onClick={closeMenu}>
            <Brand />
          </span>
          <button type="button" className="menu-button" aria-label={t.closeMenu} onClick={closeMenu}>
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              <path d="M5 5l12 12M17 5 5 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav className="menu-links">
          {t.nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>
        <div className="menu-bottom">
          <LanguageSwitch lang={lang} setLang={setLang} label={t.language} />
          <a className="btn btn-blue" href={CONSULT_LINK} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
            {t.cta}
          </a>
        </div>
      </dialog>
    </header>
  )
}
