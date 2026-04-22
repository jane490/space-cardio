import type { PlanetStatus } from '../../types'
import { PlanetDot } from '../PlanetDot/PlanetDot'
import styles from './PlanetRow.module.css'

interface PlanetRowProps {
  status: PlanetStatus
}

const STATUS_ICON: Record<string, string> = {
  completed: '✅',
  current: '🔴',
  locked: '🔒',
}

export function PlanetRow({ status }: PlanetRowProps) {
  const { planet, laps, progressPercent, status: statusType } = status

  return (
    <div className={`${styles.row} ${styles[statusType]}`}>
      <div className={styles.iconGroup}>
        <PlanetDot planetId={planet.id} />
        <span className={styles.icon}>{STATUS_ICON[statusType]}</span>
      </div>

      <div className={styles.info}>
        <p className={`${styles.name} ${statusType === 'locked' ? styles.locked : ''}`}>
          {planet.name}
          <span className={styles.nameEn}>
            {planet.nameEn}
          </span>
        </p>
        <p className={styles.subtext}>
          둘레 {planet.circumference.toLocaleString('ko-KR')}km
        </p>
      </div>

      <div className={styles.right}>
        {statusType === 'locked' ? (
          <span className={styles.lockedKm}>
            {planet.circumference.toLocaleString('ko-KR')}km
          </span>
        ) : (
          <>
            <span className={styles.laps}>
              {laps.toFixed(2)}
              <span className={styles.lapsUnit}>바퀴</span>
            </span>
            <div className={styles.miniTrack}>
              <div
                className={styles.miniFill}
                style={{ width: `${Math.min(progressPercent, 100)}%` }}
              />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
