export interface Planet {
  id: string
  name: string       // 한국어
  nameEn: string     // 영어
  circumference: number  // km (적도 둘레)
}

export type PlanetStatusType = 'completed' | 'current' | 'locked'

export interface PlanetStatus {
  planet: Planet
  laps: number              // totalKm / circumference (소수점 포함, 예: 2.34)
  status: PlanetStatusType
  progressPercent: number   // 현재 바퀴 진행도 0~100 (current용)
  remainingKm: number       // 다음 완주까지 남은 km (current용, 나머지는 0)
}
