import styles from './PlanetHero.module.css'

interface PlanetHeroProps {
  planetId: string
}

function MoonSvg() {
  return (
    <svg viewBox="0 0 80 80" className={styles.svg}>
      <defs>
        <radialGradient id="moon-g" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#c8c8d0" />
          <stop offset="100%" stopColor="#888890" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="36" fill="url(#moon-g)" />
    </svg>
  )
}

function MercurySvg() {
  return (
    <svg viewBox="0 0 80 80" className={styles.svg}>
      <defs>
        <radialGradient id="mercury-g" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#8c7c6c" />
          <stop offset="100%" stopColor="#5c4c3c" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="36" fill="url(#mercury-g)" />
    </svg>
  )
}

function MarsSvg() {
  return (
    <svg viewBox="0 0 80 80" className={styles.svg}>
      <defs>
        <radialGradient id="mars-g" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#d04030" />
          <stop offset="100%" stopColor="#882010" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="36" fill="url(#mars-g)" />
    </svg>
  )
}

function VenusSvg() {
  return (
    <svg viewBox="0 0 80 80" className={styles.svg}>
      <defs>
        <radialGradient id="venus-g" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#e8c840" />
          <stop offset="100%" stopColor="#c09820" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="36" fill="url(#venus-g)" />
    </svg>
  )
}

function EarthSvg() {
  return (
    <svg viewBox="0 0 80 80" className={styles.svg}>
      <defs>
        <radialGradient id="earth-g" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#2060c0" />
          <stop offset="100%" stopColor="#104080" />
        </radialGradient>
        <clipPath id="earth-clip">
          <circle cx="40" cy="40" r="36" />
        </clipPath>
      </defs>
      <circle cx="40" cy="40" r="36" fill="url(#earth-g)" />
      <g clipPath="url(#earth-clip)" fill="#208040" opacity="0.85">
        <ellipse cx="32" cy="34" rx="10" ry="13" transform="rotate(-20 32 34)" />
        <ellipse cx="52" cy="30" rx="7" ry="9" transform="rotate(10 52 30)" />
        <ellipse cx="48" cy="50" rx="8" ry="6" transform="rotate(-10 48 50)" />
      </g>
    </svg>
  )
}

function NeptuneSvg() {
  return (
    <svg viewBox="0 0 80 80" className={styles.svg}>
      <defs>
        <radialGradient id="neptune-g" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#2040e0" />
          <stop offset="100%" stopColor="#1020a0" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="36" fill="url(#neptune-g)" />
    </svg>
  )
}

function UranusSvg() {
  return (
    <svg viewBox="0 0 80 80" className={styles.svg}>
      <defs>
        <radialGradient id="uranus-g" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#70c0e0" />
          <stop offset="100%" stopColor="#40a0c0" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="36" fill="url(#uranus-g)" />
    </svg>
  )
}

function SaturnSvg() {
  return (
    <svg viewBox="0 0 100 80" className={styles.svg} style={{ width: 100, height: 80 }}>
      <defs>
        <radialGradient id="saturn-g" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#e0c060" />
          <stop offset="100%" stopColor="#c0a040" />
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="44" rx="46" ry="10" fill="none" stroke="#c0a040" strokeWidth="6" opacity="0.5" />
      <circle cx="50" cy="40" r="30" fill="url(#saturn-g)" />
      <path d="M 4 44 Q 50 54 96 44" fill="none" stroke="#e0c060" strokeWidth="5" opacity="0.7" />
    </svg>
  )
}

function JupiterSvg() {
  return (
    <svg viewBox="0 0 80 80" className={styles.svg}>
      <defs>
        <radialGradient id="jupiter-g" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#d08040" />
          <stop offset="100%" stopColor="#a05020" />
        </radialGradient>
        <clipPath id="jupiter-clip">
          <circle cx="40" cy="40" r="36" />
        </clipPath>
      </defs>
      <circle cx="40" cy="40" r="36" fill="url(#jupiter-g)" />
      <g clipPath="url(#jupiter-clip)" opacity="0.3">
        <rect x="4" y="28" width="72" height="6" fill="#c06020" />
        <rect x="4" y="38" width="72" height="4" fill="#e09040" />
        <rect x="4" y="46" width="72" height="7" fill="#b05010" />
      </g>
    </svg>
  )
}

const PLANET_SVG: Record<string, () => React.JSX.Element> = {
  moon:    MoonSvg,
  mercury: MercurySvg,
  mars:    MarsSvg,
  venus:   VenusSvg,
  earth:   EarthSvg,
  neptune: NeptuneSvg,
  uranus:  UranusSvg,
  saturn:  SaturnSvg,
  jupiter: JupiterSvg,
}

export function PlanetHero({ planetId }: PlanetHeroProps) {
  const SvgComponent = PLANET_SVG[planetId] ?? MoonSvg
  return (
    <div className={styles.wrapper}>
      <SvgComponent />
    </div>
  )
}
