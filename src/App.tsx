import { calcPlanetStatuses } from './constants/planets'
import { HeroCard } from './components/HeroCard/HeroCard'
import { PlanetList } from './components/PlanetList/PlanetList'
import styles from './App.module.css'

export default function App() {
  const params = new URLSearchParams(window.location.search)
  const totalKm = Math.max(0, parseFloat(params.get('km') ?? '0') || 0)
  const statuses = calcPlanetStatuses(totalKm)
  const currentStatus = statuses.find(s => s.status === 'current') ?? null

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <p className={styles.serviceName}>걸어서 우주속으로</p>
        <h1 className={styles.totalKm}>
          {totalKm.toLocaleString('ko-KR')}
          <span className={styles.totalKmUnit}>km</span>
        </h1>
      </header>

      {currentStatus ? (
        <HeroCard status={currentStatus} />
      ) : (
        <div className={styles.noData}>
          🚀 전 행성 완주! 은하계 밖으로 나갔어요
        </div>
      )}

      <PlanetList statuses={statuses} />
    </div>
  )
}
