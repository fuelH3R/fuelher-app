import './App.css'
import BottomNav from './components/BottomNav'
import { useHashRoute } from './hooks/useHashRoute'
import { useFuelherStore } from './hooks/useFuelherStore'
import { ROUTES } from './lib/routes'
import { useState } from 'react'
import Dashboard from './screens/Dashboard'
import LogFood from './screens/LogFood'
import LogHydration from './screens/LogHydration'
import LogPump from './screens/LogPump'
import LogWorkout from './screens/LogWorkout'

function App() {
  const { routeKey, navigate } = useHashRoute()
  const { data, setData } = useFuelherStore()
  const [flash, setFlash] = useState(null)

  function goDashboard() {
    navigate(ROUTES.dashboard.key)
  }

  function addPumpLog(entry) {
    setData((prev) => ({ ...prev, pumpLogs: [entry, ...prev.pumpLogs] }))
  }

  function addHydrationLog(entry) {
    setData((prev) => ({
      ...prev,
      hydrationLogs: [entry, ...prev.hydrationLogs],
    }))
  }

  function addFoodLog(entry) {
    setData((prev) => ({ ...prev, foodLogs: [entry, ...prev.foodLogs] }))
  }

  function addWorkoutLog(entry) {
    setData((prev) => ({
      ...prev,
      workoutLogs: [entry, ...prev.workoutLogs],
    }))
  }

  let screen = null
  switch (routeKey) {
    case ROUTES.pump.key:
      screen = (
        <LogPump
          onSave={(entry) => {
            addPumpLog(entry)
            setFlash({ id: Date.now(), message: 'Pump saved.' })
            goDashboard()
          }}
        />
      )
      break
    case ROUTES.hydration.key:
      screen = (
        <LogHydration
          onSave={(entry) => {
            addHydrationLog(entry)
            setFlash({ id: Date.now(), message: 'Hydration saved.' })
            goDashboard()
          }}
        />
      )
      break
    case ROUTES.food.key:
      screen = (
        <LogFood
          onSave={(entry) => {
            addFoodLog(entry)
            setFlash({ id: Date.now(), message: 'Food saved.' })
            goDashboard()
          }}
        />
      )
      break
    case ROUTES.workout.key:
      screen = (
        <LogWorkout
          onSave={(entry) => {
            addWorkoutLog(entry)
            setFlash({ id: Date.now(), message: 'Workout saved.' })
            goDashboard()
          }}
        />
      )
      break
    case ROUTES.dashboard.key:
    default:
      screen = (
        <Dashboard
          data={data}
          flash={flash}
          onDismissFlash={() => setFlash(null)}
        />
      )
  }

  return (
    <div className="app">
      <main className="app__main">{screen}</main>
      <BottomNav activeKey={routeKey} onNavigate={navigate} />
    </div>
  )
}

export default App
