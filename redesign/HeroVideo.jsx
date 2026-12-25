import { useEffect, useRef, useState } from 'react'

const base = import.meta.env.BASE_URL
const PHONE = '(max-width: 767px) and (orientation: portrait)'
const LOOP_FROM = 20.1 // the whole film plays once from second 0; after it the calm end at the railing repeats
const file = () => `${base}video/hero-${matchMedia(PHONE).matches ? 'tall' : 'wide'}.mp4`

// Safari can get stuck before the first frame when it streams from the server,
// so the small file is downloaded first and then played from memory.
const saved = {}
const download = (url) =>
  (saved[url] ??= fetch(url)
    .then((answer) => (answer.ok ? answer.blob() : Promise.reject(new Error('no video'))))
    .then((blob) => URL.createObjectURL(blob))
    .catch((error) => {
      delete saved[url]
      throw error
    }))
const wide = (ext) => [960, 1600].map((w) => `${base}img/hero-wide-${w}.${ext} ${w}w`).join(', ')

// The still picture is the first frame of the video, so the change is invisible.
// The video starts loading only after the page is ready, and never for people who
// asked for less motion or less data. If it cannot play, the picture simply stays.
export default function HeroVideo({ alt }) {
  const [src, setSrc] = useState(null)
  const [ready, setReady] = useState(false)
  const video = useRef(null)
  const time = useRef(0)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return
    let timer = 0
    let wanted = null
    const show = () => {
      const url = (wanted = file())
      // if the download fails the picture stays
      download(url).then((ready) => wanted === url && setSrc(ready), () => {})
    }
    const start = () => {
      // after the opening, so both never compete
      timer = setTimeout(show, document.documentElement.classList.contains('op-play') ? 2400 : 200)
    }
    if (document.readyState === 'complete') start()
    else addEventListener('load', start, { once: true })
    // a turned phone or a resized window gets the other version, at the same moment of the film
    const shape = matchMedia(PHONE)
    const swap = () => wanted && show()
    shape.addEventListener('change', swap)
    return () => {
      wanted = null
      shape.removeEventListener('change', swap)
      clearTimeout(timer)
      removeEventListener('load', start)
    }
  }, [])

  useEffect(() => {
    const el = video.current
    if (!el) return
    setReady(false)
    el.muted = true // React does not write this attribute, and phones need it to autoplay
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? el.play().catch(() => {}) : el.pause()))
    observer.observe(el)
    return () => {
      time.current = el.currentTime
      observer.disconnect()
    }
  }, [src])

  const again = ({ currentTarget }) => {
    currentTarget.currentTime = LOOP_FROM
    currentTarget.play().catch(() => {})
  }

  return (
    <div className="hero-media hero-film">
      <picture>
        <source type="image/avif" media={PHONE} srcSet={`${base}img/hero-tall-608.avif`} />
        <source type="image/webp" media={PHONE} srcSet={`${base}img/hero-tall-608.webp`} />
        <source type="image/avif" srcSet={wide('avif')} sizes="100vw" />
        <img src={`${base}img/hero-wide-960.webp`} srcSet={wide('webp')} sizes="100vw" alt={alt} width="1600" height="900" fetchpriority="high" decoding="async" />
      </picture>
      {src && <video ref={video} src={src} className={ready ? 'on' : undefined} key={src} muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} onLoadedMetadata={(event) => (event.currentTarget.currentTime = time.current)} onPlaying={() => setReady(true)} onEnded={again} />}
    </div>
  )
}
