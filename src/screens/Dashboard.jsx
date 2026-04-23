import ScreenShell from './ScreenShell'
import './Dashboard.css'
import { useEffect } from 'react'
import {
  formatShortDate,
  formatTime,
  localDayKey,
  localDayKeyFromIso,
} from '../lib/datetime'

function sumBy(list, fn) {
  return list.reduce((acc, item) => acc + fn(item), 0)
}

export default function Dashboard({ data, flash, onDismissFlash }) {
  const safe = data ?? {
    pumpLogs: [],
    hydrationLogs: [],
    foodLogs: [],
    workoutLogs: [],
  }

  const todayKey = localDayKey(new Date())

  const pumpToday = safe.pumpLogs.filter(
    (l) => localDayKeyFromIso(l.at) === todayKey,
  )
  const hydrationToday = safe.hydrationLogs.filter(
    (l) => localDayKeyFromIso(l.at) === todayKey,
  )
  const foodToday = safe.foodLogs.filter(
    (l) => localDayKeyFromIso(l.at) === todayKey,
  )
  const workoutToday = safe.workoutLogs.filter(
    (l) => localDayKeyFromIso(l.at) === todayKey,
  )

  const totalPumpedOunces = sumBy(pumpToday, (l) => Number(l.ounces) || 0)
  const pumpSessions = pumpToday.length
  const hydrationOunces = sumBy(hydrationToday, (l) => Number(l.ounces) || 0)
  const foodEntries = foodToday.length
  const workouts = workoutToday.length

  const activity = [
    ...safe.pumpLogs.map((l) => ({
      id: `pump_${l.id}`,
      at: l.at,
      title: 'Pump',
      detail: `${l.ounces} oz • ${l.minutes} min`,
    })),
    ...safe.hydrationLogs.map((l) => ({
      id: `hydration_${l.id}`,
      at: l.at,
      title: 'Hydration',
      detail: `${l.ounces} oz`,
    })),
    ...safe.foodLogs.map((l) => ({
      id: `food_${l.id}`,
      at: l.at,
      title: 'Food',
      detail: l.description,
    })),
    ...safe.workoutLogs.map((l) => ({
      id: `workout_${l.id}`,
      at: l.at,
      title: 'Workout',
      detail: l.notes || 'Workout logged',
    })),
  ]
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
    .slice(0, 10)

  function formatWhen(isoString) {
    const dayKey = localDayKeyFromIso(isoString)
    if (dayKey === todayKey) return formatTime(isoString)
    return `${formatShortDate(isoString)} • ${formatTime(isoString)}`
  }

  useEffect(() => {
    if (!flash) return
    const t = window.setTimeout(() => onDismissFlash?.(), 2200)
    return () => window.clearTimeout(t)
  }, [flash, onDismissFlash])

  return (
    <ScreenShell title="Dashboard">
      {flash ? (
        <div className="card flash" role="status" aria-live="polite">
          <p className="flash__text">{flash.message}</p>
        </div>
      ) : null}
      <h2 className="sectionTitle">Today</h2>
      <div className="statsGrid">
        <div className="card stat">
          <p className="stat__label">Pumped</p>
          <p className="stat__value">{totalPumpedOunces.toFixed(1)}</p>
          <p className="stat__sub">ounces</p>
        </div>
        <div className="card stat">
          <p className="stat__label">Pump Sessions</p>
          <p className="stat__value">{pumpSessions}</p>
          <p className="stat__sub">sessions</p>
        </div>
        <div className="card stat">
          <p className="stat__label">Hydration</p>
          <p className="stat__value">{hydrationOunces.toFixed(1)}</p>
          <p className="stat__sub">ounces</p>
        </div>
        <div className="card stat">
          <p className="stat__label">Food</p>
          <p className="stat__value">{foodEntries}</p>
          <p className="stat__sub">entries</p>
        </div>
        <div className="card stat">
          <p className="stat__label">Workouts</p>
          <p className="stat__value">{workouts}</p>
          <p className="stat__sub">logged</p>
        </div>
      </div>

      <h2 className="sectionTitle">Recent Activity</h2>
      <div className="activity">
        {activity.length === 0 ? (
          <div className="card">
            <p className="muted">No activity yet. Use the tabs below to log.</p>
          </div>
        ) : (
          activity.map((item) => (
            <div key={item.id} className="card activityItem">
              <div className="activityItem__left">
                <p className="activityItem__title">{item.title}</p>
                <p className="activityItem__detail">{item.detail}</p>
              </div>
              <p className="activityItem__when">{formatWhen(item.at)}</p>
            </div>
          ))
        )}
      </div>
    </ScreenShell>
  )
}
