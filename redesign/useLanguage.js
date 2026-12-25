import { useEffect, useState } from 'react'
import { TEXT } from './translations.js'

// Uzbek first; the visitor's choice is remembered and written to <html lang>.
export function useLanguage() {
  const [lang, setLang] = useState('uz')

  useEffect(() => {
    try {
      if (localStorage.getItem('upnex-lang') === 'en') setLang('en')
    } catch {
      /* storage can be blocked: stay on Uzbek */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = TEXT[lang].pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', TEXT[lang].pageText)
  }, [lang])

  const choose = (next) => {
    setLang(next)
    try {
      localStorage.setItem('upnex-lang', next)
    } catch {
      /* the choice just won't be remembered */
    }
  }

  return [lang, choose]
}
