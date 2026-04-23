import ScreenShell from './ScreenShell'
import { useMemo, useState } from 'react'
import { createId } from '../lib/ids'
import { fromDatetimeLocalValue, toDatetimeLocalValue } from '../lib/datetime'

export default function LogWorkout({ onSave }) {
  const defaultAt = useMemo(() => toDatetimeLocalValue(new Date()), [])
  const [at, setAt] = useState(defaultAt)
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')

  function onSubmit(e) {
    e.preventDefault()
    setError('')

    const date = fromDatetimeLocalValue(at)
    if (!date) return setError('Please choose a date/time.')

    onSave?.({
      id: createId(),
      at: date.toISOString(),
      notes: notes.trim(),
    })
  }

  return (
    <ScreenShell title="Log Workout">
      <div className="card">
        <form className="form" onSubmit={onSubmit}>
          <div className="field">
            <label className="label" htmlFor="workoutAt">
              Date/time
            </label>
            <input
              id="workoutAt"
              className="input"
              type="datetime-local"
              value={at}
              onChange={(e) => setAt(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label className="label" htmlFor="workoutNotes">
              Notes
            </label>
            <textarea
              id="workoutNotes"
              className="textarea"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. 20 min walk + light stretch"
            />
          </div>

          {error ? <p className="error">{error}</p> : null}

          <div className="actions">
            <button className="buttonPrimary" type="submit">
              Save
            </button>
            <p className="help">Saving will return you to the Dashboard.</p>
          </div>
        </form>
      </div>
    </ScreenShell>
  )
}
