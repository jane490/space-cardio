import type { PlanetStatus } from '../../types'
import { PlanetHero } from '../PlanetHero/PlanetHero'
import styles from './HeroCard.module.css'

interface HeroCardProps {
  status: PlanetStatus
}

export function HeroCard({ status }: HeroCardProps) {
  const { planet, laps, progressPercent, remainingKm } = status

  return (
    <div className={styles.card}>
      <div className={styles.badge}>현재 도전 중</div>
      <div className={styles.planetRow}>
        <div className={styles.walkerWrapper}>
          <PlanetHero planetId={planet.id} />
          <span className={styles.walker}>🚶</span>
        </div>
      </div>
      <h2 className={styles.planetName}>{planet.name}</h2>
      <p className={styles.planetNameEn}>{planet.nameEn}</p>
      <p className={styles.laps}>
        {laps.toFixed(2)}
        <span className={styles.lapsUnit}>바퀴</span>
      </p>
      <div className={styles.trackWrapper}>
        <div className={styles.trackLabel}>
          <span>0</span>
          <span>{progressPercent}%</span>
          <span>1바퀴 ({planet.circumference.toLocaleString('ko-KR')}km)</span>
        </div>
        <div className={styles.track}>
          <div
            className={styles.fill}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
      <p className={styles.remaining}>
        완주까지{' '}
        <span className={styles.remainingKm}>
          {remainingKm.toLocaleString('ko-KR')}km
        </span>{' '}
        남음
      </p>
    </div>
  )
}
