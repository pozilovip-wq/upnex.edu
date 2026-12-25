import { Arrow } from './Hero.jsx'
import { Brand, LanguageSwitch } from './Header.jsx'
import { Headline } from './Section.jsx'
import { CONSULT_LINK } from './translations.js'

const INSTAGRAM = 'https://www.instagram.com/upnex.uz'
const out = { target: '_blank', rel: 'noopener noreferrer' }

export function Contact({ t }) {
  return (
    <section id="contact" className="block contact">
      <div className="wrap">
        <Headline lines={t.title} />
        <div className="contact-action" data-play="">
          <a className="btn btn-blue" href={CONSULT_LINK} {...out}>
            {t.write}
            <Arrow />
          </a>
          {/* the plane from the opening crosses once and lands beside the button */}
          <svg className="landing" width="44" height="44" viewBox="-6 -6 12 12" aria-hidden="true">
            <path d="M5.200 0-4.600-4.300-2.300 0Z" fill="#fff" />
            <path d="M5.200 0-4.600 4.300-2.300 0Z" fill="#a1a1aa" />
          </svg>
        </div>
        <dl className="contact-list">
          <div>
            <dt>Telegram</dt>
            <dd><a href={CONSULT_LINK} {...out}>@upnex_admin</a></dd>
          </div>
          <div>
            <dt>Instagram</dt>
            <dd><a href={INSTAGRAM} {...out}>@upnex.uz</a></dd>
          </div>
          <div>
            <dt>{t.office}</dt>
            <dd>{t.address}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

export function Footer({ t, lang, setLang }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <Brand />
        <nav aria-label={t.footerMenu}>
          {t.nav.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
          <a href={CONSULT_LINK} {...out}>Telegram</a>
          <a href={INSTAGRAM} {...out}>Instagram</a>
        </nav>
        <LanguageSwitch lang={lang} setLang={setLang} label={t.language} />
        <p>© 2026 UPNEX</p>
      </div>
    </footer>
  )
}
