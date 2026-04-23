import ScreenShell from './ScreenShell'
import { useMemo, useState } from 'react'
import { createId } from '../lib/ids'
import { fromDatetimeLocalValue, toDatetimeLocalValue } from '../lib/datetime'

export default function LogPump({ onSave }) {
  const defaultAt = useMemo(() => toDatetimeLocalValue(new Date()), [])
  const [at, setAt] = useState(defaultAt)
  const [minutes, setMinutes] = useState('')
  const [ounces, setOunces] = useState('')
  const [error, setError] = useState('')

  function onSubmit(e) {
    e.preventDefault()
    setError('')

    const date = fromDatetimeLocalValue(at)
    const minutesNumber = Number(minutes)
    const ouncesNumber = Number(ounces)

    if (!date) return setError('Please choose a date/time.')
    if (!Number.isFinite(minutesNumber) || minutesNumber <= 0)
      return setError('Minutes must be a number greater than 0.')
    if (!Number.isFinite(ouncesNumber) || ouncesNumber <= 0)
      return setError('Ounces must be a number greater than 0.')

    onSave?.({
      id: createId(),
      at: date.toISOString(),
      minutes: minutesNumber,
      ounces: ouncesNumber,
    })
  }

  return (
    <ScreenShell title="Log Pump">
      <div className="card">
        <form className="form" onSubmit={onSubmit}>
          <div className="field">
            <label className="label" htmlFor="pumpAt">
              Date/time
            </label>
            <input
              id="pumpAt"
              className="input"
              type="datetime-local"
              value={at}
              onChange={(e) => setAt(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label className="label" htmlFor="pumpMinutes">
              Minutes
            </label>
            <input
              id="pumpMinutes"
              className="input"
              type="number"
              inputMode="decimal"
              min="1"
              step="1"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              placeholder="e.g. 20"
              required
            />
          </div>

          <div className="field">
            <label className="label" htmlFor="pumpOunces">
              Ounces
            </label>
            <input
              id="pumpOunces"
              className="input"
              type="number"
              inputMode="decimal"
              min="0.1"
              step="0.1"
              value={ounces}
              onChange={(e) => setOunces(e.target.value)}
              placeholder="e.g. 5"
              required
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
