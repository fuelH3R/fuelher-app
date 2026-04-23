const STORAGE_KEY = 'fuelher_mvp_v1'

export function defaultFuelherData() {
  return {
    version: 1,
    createdAt: new Date().toISOString(),
    pumpLogs: [],
    hydrationLogs: [],
    foodLogs: [],
    workoutLogs: [],
  }
}

export function loadFuelherData() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultFuelherData()
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return defaultFuelherData()
    return { ...defaultFuelherData(), ...parsed }
  } catch {
    return defaultFuelherData()
  }
}

export function saveFuelherData(data) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function clearFuelherData() {
  window.localStorage.removeItem(STORAGE_KEY)
}

