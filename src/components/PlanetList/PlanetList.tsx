import type { PlanetStatus } from '../../types'
import { PlanetRow } from '../PlanetRow/PlanetRow'
import styles from './PlanetList.module.css'

interface PlanetListProps {
  statuses: PlanetStatus[]
}

export function PlanetList({ statuses }: PlanetListProps) {
  const completed = statuses.filter(s => s.status === 'completed')
  const current = statuses.find(s => s.status === 'current')
  const locked = statuses.filter(s => s.status === 'locked')

  return (
    <div className={styles.section}>
      {completed.length > 0 && (
        <>
          <p className={styles.sectionTitle}>완주한 천체</p>
          {completed.map(s => (
            <PlanetRow key={s.planet.id} status={s} />
          ))}
        </>
      )}

      {current && (
        <>
          <p className={styles.sectionTitle}>도전 중</p>
          <PlanetRow status={current} />
        </>
      )}

      {locked.length > 0 && (
        <>
          <p className={styles.sectionTitle}>다음 목표</p>
          {locked.map(s => (
            <PlanetRow key={s.planet.id} status={s} />
          ))}
        </>
      )}
    </div>
  )
}
