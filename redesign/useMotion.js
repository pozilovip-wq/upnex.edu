import { useEffect } from 'react'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Everything is visible by default. The "motion" class switches the hidden start states on,
// so without JavaScript or with reduced motion nothing can stay hidden.
export function useMotion() {
  useEffect(() => {
    if (reduced() || !('IntersectionObserver' in window)) return
    const watch = (selector, options) => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('in')
          observer.unobserve(entry.target)
          entry.target.querySelectorAll('[data-count]').forEach(countUp)
        })
      }, options)
      document.querySelectorAll(selector).forEach((el) => observer.observe(el))
      return observer
    }
    // the looping scroll icon rests while the first screen is out of view
    const hero = document.querySelector('.hero')
    const loop = new IntersectionObserver(([entry]) => hero.classList.toggle('away', !entry.isIntersecting))
    loop.observe(hero)
    const observers = [
      loop,
      watch('[data-in]', { rootMargin: '0px 0px -3% 0px' }),
      watch('[data-play]', { threshold: 0.55 }),
    ]
    // a step lights up when its dot passes the plane, which sticks at 60% of the screen height
    const steps = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.target.closest('.step').classList.toggle('is-on', entry.isIntersecting)),
      { rootMargin: '100000px 0px -40% 0px' }
    )
    document.querySelectorAll('.step-line > i').forEach((dot) => steps.observe(dot))
    observers.push(steps)
    document.documentElement.classList.add('motion')
    return () => {
      observers.forEach((observer) => observer.disconnect())
      document.documentElement.classList.remove('motion')
    }
  }, [])
}

// The real number is in the HTML; it only counts up once, when it comes into view.
function countUp(el) {
  const end = Number(el.dataset.count)
  const start = performance.now()
  const frame = (now) => {
    const p = Math.min(1, (now - start) / 1200)
    el.textContent = Math.round(end * (1 - (1 - p) ** 4))
    if (p < 1) requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

// Calls update(viewportHeight) while the section is near the screen. It never touches scrolling itself.
export function useScrollIn(ref, update) {
  useEffect(() => {
    if (reduced() || !('IntersectionObserver' in window)) return
    let raf = 0
    const run = () => {
      raf = 0
      update(ref.current, window.innerHeight)
    }
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(run)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        const change = entry.isIntersecting ? addEventListener : removeEventListener
        change('scroll', ask, { passive: true })
        change('resize', ask)
        ask()
      },
      { rootMargin: '20% 0px' }
    )
    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      removeEventListener('scroll', ask)
      removeEventListener('resize', ask)
      cancelAnimationFrame(raf)
    }
  }, [ref, update])
}
