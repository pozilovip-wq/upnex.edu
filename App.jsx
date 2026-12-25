import Opening from './redesign/Opening.jsx'
import Header from './redesign/Header.jsx'
import Hero from './redesign/Hero.jsx'
import About from './redesign/About.jsx'
import Services from './redesign/Services.jsx'
import Process from './redesign/Process.jsx'
import Quote from './redesign/Quote.jsx'
import Results from './redesign/Results.jsx'
import Match from './redesign/Match.jsx'
import Team from './redesign/Team.jsx'
import Faq from './redesign/Faq.jsx'
import { Contact, Footer } from './redesign/Contact.jsx'
import { TEXT } from './redesign/translations.js'
import { useLanguage } from './redesign/useLanguage.js'
import { useMotion } from './redesign/useMotion.js'

export default function App() {
  const [lang, setLang] = useLanguage()
  const t = TEXT[lang]
  useMotion()

  return (
    <>
      <Opening t={t} />
      <Header t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} />
        <About t={t.about} />
        <Services t={t.services} />
        <Process t={t.process} />
        <Quote t={t.quote} />
        <Results t={t.results} />
        <Match t={t.match} />
        <Team t={t.team} />
        <Faq t={t.faq} />
        <Contact t={t.contact} />
      </main>
      <Footer t={t} lang={lang} setLang={setLang} />
    </>
  )
}
