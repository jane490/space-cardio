import type { Planet, PlanetStatus } from '../types'

export const PLANETS: Planet[] = [
  { id: 'moon',    name: '달',    nameEn: 'Moon',    circumference: 10917  },
  { id: 'mercury', name: '수성',  nameEn: 'Mercury', circumference: 15329  },
  { id: 'mars',    name: '화성',  nameEn: 'Mars',    circumference: 21344  },
  { id: 'venus',   name: '금성',  nameEn: 'Venus',   circumference: 38025  },
  { id: 'earth',   name: '지구',  nameEn: 'Earth',   circumference: 40075  },
  { id: 'neptune', name: '해왕성', nameEn: 'Neptune', circumference: 154705 },
  { id: 'uranus',  name: '천왕성', nameEn: 'Uranus',  circumference: 159354 },
  { id: 'saturn',  name: '토성',  nameEn: 'Saturn',  circumference: 365882 },
  { id: 'jupiter', name: '목성',  nameEn: 'Jupiter', circumference: 439264 },
]

export function calcPlanetStatuses(totalKm: number): PlanetStatus[] {
  const km = Math.max(0, totalKm)
  let foundCurrent = false

  return PLANETS.map(planet => {
    const laps = km / planet.circumference

    if (!foundCurrent && laps < 1.0) {
      foundCurrent = true
      return {
        planet,
        laps,
        status: 'current' as const,
        // Cap at 99 to prevent showing 100% while badge still reads "현재 도전 중"
        progressPercent: Math.min(99, Math.round(laps * 100)),
        remainingKm: planet.circumference - km,
      }
    }

    if (laps >= 1.0) {
      return {
        planet,
        laps,
        status: 'completed' as const,
        progressPercent: 100,
        remainingKm: 0,
      }
    }

    // locked
    return {
      planet,
      laps,
      status: 'locked' as const,
      progressPercent: 0,
      remainingKm: 0,
    }
  })
}
