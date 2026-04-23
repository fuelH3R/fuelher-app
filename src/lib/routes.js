export const ROUTES = {
  dashboard: { key: 'dashboard', label: 'Dashboard', hash: '#/dashboard' },
  pump: { key: 'pump', label: 'Pump', hash: '#/log-pump' },
  hydration: { key: 'hydration', label: 'Hydration', hash: '#/log-hydration' },
  food: { key: 'food', label: 'Food', hash: '#/log-food' },
  workout: { key: 'workout', label: 'Workout', hash: '#/log-workout' },
}

export const ROUTE_LIST = [
  ROUTES.dashboard,
  ROUTES.pump,
  ROUTES.hydration,
  ROUTES.food,
  ROUTES.workout,
]

export function routeKeyFromHash(hash) {
  const h = (hash || '').toLowerCase()
  if (h === '#/' || h === '#') return ROUTES.dashboard.key
  if (h.startsWith('#/dashboard')) return ROUTES.dashboard.key
  if (h.startsWith('#/log-pump')) return ROUTES.pump.key
  if (h.startsWith('#/log-hydration')) return ROUTES.hydration.key
  if (h.startsWith('#/log-food')) return ROUTES.food.key
  if (h.startsWith('#/log-workout')) return ROUTES.workout.key
  return ROUTES.dashboard.key
}

export function hashFromRouteKey(routeKey) {
  const match = ROUTE_LIST.find((r) => r.key === routeKey)
  return match?.hash ?? ROUTES.dashboard.hash
}
