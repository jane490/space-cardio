import styles from './PlanetDot.module.css'

interface PlanetDotProps {
  planetId: string
}

const PLANET_GRADIENT: Record<string, string> = {
  moon:    'radial-gradient(circle at 35% 35%, #c8c8d0, #888890)',
  mercury: 'radial-gradient(circle at 35% 35%, #8c7c6c, #5c4c3c)',
  mars:    'radial-gradient(circle at 35% 35%, #d04030, #882010)',
  venus:   'radial-gradient(circle at 35% 35%, #e8c840, #c09820)',
  earth:   'radial-gradient(circle at 35% 35%, #2060c0, #208040)',
  neptune: 'radial-gradient(circle at 35% 35%, #2040e0, #1020a0)',
  uranus:  'radial-gradient(circle at 35% 35%, #70c0e0, #40a0c0)',
  saturn:  'radial-gradient(circle at 35% 35%, #e0c060, #c0a040)',
  jupiter: 'radial-gradient(circle at 35% 35%, #d08040, #a05020)',
}

export function PlanetDot({ planetId }: PlanetDotProps) {
  return (
    <div
      className={`${styles.dot} ${planetId === 'saturn' ? styles.saturn : ''}`}
      style={{ background: PLANET_GRADIENT[planetId] ?? PLANET_GRADIENT.moon }}
    />
  )
}
