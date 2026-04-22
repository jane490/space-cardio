import { describe, it, expect } from 'vitest'
import { PLANETS, calcPlanetStatuses } from '../constants/planets'

describe('PLANETS', () => {
  it('9개 천체 정의됨', () => {
    expect(PLANETS).toHaveLength(9)
  })

  it('둘레 오름차순 정렬 (달이 첫 번째, 목성이 마지막)', () => {
    expect(PLANETS[0].id).toBe('moon')
    expect(PLANETS[8].id).toBe('jupiter')
    for (let i = 1; i < PLANETS.length; i++) {
      expect(PLANETS[i].circumference).toBeGreaterThan(PLANETS[i - 1].circumference)
    }
  })

  it('모든 천체에 id, name, nameEn, circumference 존재', () => {
    PLANETS.forEach(p => {
      expect(p.id).toBeTruthy()
      expect(p.name).toBeTruthy()
      expect(p.nameEn).toBeTruthy()
      expect(p.circumference).toBeGreaterThan(0)
    })
  })
})

describe('calcPlanetStatuses', () => {
  it('0km: 달이 current, 나머지 locked', () => {
    const statuses = calcPlanetStatuses(0)
    expect(statuses[0].status).toBe('current')
    expect(statuses[1].status).toBe('locked')
    expect(statuses[0].laps).toBe(0)
    expect(statuses[0].progressPercent).toBe(0)
    expect(statuses[0].remainingKm).toBe(10917)
  })

  it('8500km: 달이 current (0.78바퀴), 나머지 locked', () => {
    const statuses = calcPlanetStatuses(8500)
    expect(statuses[0].status).toBe('current')
    expect(statuses[0].laps).toBeCloseTo(0.778, 2)
    expect(statuses[1].status).toBe('locked')
  })

  it('달 완주(10917km): 달 completed, 수성 current', () => {
    const statuses = calcPlanetStatuses(10917)
    expect(statuses[0].status).toBe('completed')
    expect(statuses[0].laps).toBeCloseTo(1.0, 1)
    expect(statuses[1].status).toBe('current')
  })

  it('25000km: 달·수성·화성 completed, 금성 current', () => {
    const statuses = calcPlanetStatuses(25000)
    expect(statuses[0].status).toBe('completed') // 달: 2.29바퀴
    expect(statuses[1].status).toBe('completed') // 수성: 1.63바퀴
    expect(statuses[2].status).toBe('completed') // 화성: 1.17바퀴
    expect(statuses[3].status).toBe('current')   // 금성: 0.66바퀴
    expect(statuses[4].status).toBe('locked')    // 지구
  })

  it('current 천체의 remainingKm = 둘레 - totalKm', () => {
    const statuses = calcPlanetStatuses(8500)
    const moon = statuses[0]
    expect(moon.remainingKm).toBe(10917 - 8500) // 2417
  })

  it('current 천체의 progressPercent = (totalKm / circumference) * 100 반올림', () => {
    const statuses = calcPlanetStatuses(8500)
    const moon = statuses[0]
    expect(moon.progressPercent).toBe(Math.round((8500 / 10917) * 100)) // 78
  })

  it('completed 천체의 laps는 2+ 가능', () => {
    const statuses = calcPlanetStatuses(25000)
    const moon = statuses[0]
    expect(moon.laps).toBeGreaterThan(2)
  })

  it('locked 천체의 progressPercent = 0, remainingKm = 0', () => {
    const statuses = calcPlanetStatuses(8500)
    const mercury = statuses[1]
    expect(mercury.status).toBe('locked')
    expect(mercury.progressPercent).toBe(0)
    expect(mercury.remainingKm).toBe(0)
  })

  it('전 행성 완주(500000km): 모두 completed, current 없음', () => {
    const statuses = calcPlanetStatuses(500000)
    expect(statuses.every(s => s.status === 'completed')).toBe(true)
  })
})
