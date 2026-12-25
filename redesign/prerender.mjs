// Writes the server-rendered page into dist/index.html, so the text reads without
// JavaScript and the opening starts before the app code has loaded.
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'

const { render } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url))
const page = new URL('../dist/index.html', import.meta.url)
const font = readdirSync(new URL('../dist/assets/', import.meta.url)).find((file) =>
  /^inter-latin-wght-normal-.*\.woff2$/.test(file)
)

let html = readFileSync(page, 'utf8').replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)
if (font) {
  const preload = `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`
  html = html.replace('</head>', () => `  ${preload}\n  </head>`)
}
// The styles are small, so they travel inside the page and nothing blocks the first paint.
html = html.replace(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/, (_, file) => {
  const css = readFileSync(new URL(`../dist/${file}`, import.meta.url), 'utf8')
  return `<style>${css.replaceAll('</', '<\\/')}</style>`
})
// The page is already readable, so the text and photo download before the script.
html = html.replace('<script type="module"', '<script type="module" fetchpriority="low"')
writeFileSync(page, html)
rmSync(new URL('../dist-ssr/', import.meta.url), { recursive: true, force: true })
