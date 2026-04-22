import { useMemo, useState } from 'react'
import LogoMark from './LogoMark'

const PRIMARY_LOGO_CANDIDATES = [
  '/assets/logo1(2).png',
  '/assets/logo1(2).jpg',
  '/assets/logo1(2).jpeg',
  '/assets/logo1(2).webp',
  '/assets/logo1(2).svg',
  '/assets/logo1%282%29.png',
  '/assets/logo1%282%29.jpg',
  '/assets/logo1%282%29.jpeg',
  '/assets/logo1%282%29.webp',
  '/assets/logo1%282%29.svg',
  '/logo1(2).png',
  '/logo1(2).jpg',
  '/logo1(2).jpeg',
]

const SECONDARY_LOGO_CANDIDATES = [
  '/assets/logo1.png',
  '/assets/logo1.jpg',
  '/assets/logo1.jpeg',
  '/assets/logo1.webp',
  '/assets/logo1.svg',
  '/logo1.png',
  '/logo1.jpg',
  '/logo1.jpeg',
]

function AutoLogoImage({ candidates, alt, className, roundedClassName }) {
  const [index, setIndex] = useState(0)
  const src = useMemo(() => candidates[index], [candidates, index])
  const hasSrc = Boolean(src)

  if (!hasSrc) {
    return (
      <div className={roundedClassName}>
        <LogoMark className={className} />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setIndex((current) => current + 1)}
      loading="lazy"
      decoding="async"
    />
  )
}

export function PrimaryLogo({ className = 'h-12 w-12 rounded-xl object-cover' }) {
  return (
    <AutoLogoImage
      candidates={PRIMARY_LOGO_CANDIDATES}
      alt="Gloriam official crest logo"
      className={className}
      roundedClassName="rounded-xl bg-slate-50 p-1"
    />
  )
}

export function SecondaryLogo({
  className = 'h-12 w-12 rounded-xl object-cover',
}) {
  return (
    <AutoLogoImage
      candidates={SECONDARY_LOGO_CANDIDATES}
      alt="Gloriam promotional logo"
      className={className}
      roundedClassName="rounded-xl bg-slate-50 p-1"
    />
  )
}

