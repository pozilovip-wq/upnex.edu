const base = import.meta.env.BASE_URL
const srcSet = (name, ext) => [480, 960].map((w) => `${base}img/${name}-${w}.${ext} ${w}w`).join(', ')

export default function Picture({ name, alt, sizes, height = 1200, ...rest }) {
  return (
    <picture {...rest}>
      <source type="image/avif" srcSet={srcSet(name, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(name, 'webp')} sizes={sizes} />
      <img src={`${base}img/${name}-960.webp`} alt={alt} width="960" height={height} loading="lazy" decoding="async" />
    </picture>
  )
}
