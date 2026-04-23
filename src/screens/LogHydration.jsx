import ScreenShell from './ScreenShell'
import { useMemo, useState } from 'react'
import { createId } from '../lib/ids'
import { fromDatetimeLocalValue, toDatetimeLocalValue } from '../lib/datetime'

export default function LogHydration({ onSave }) {
  const defaultAt = useMemo(() => toDatetimeLocalValue(new Date()), [])
  const [at, setAt] = useState(defaultAt)
  const [ounces, setOunces] = useState('')
  const [error, setError] = useState('')

  function onSubmit(e) {
    e.preventDefault()
    setError('')

    const date = fromDatetimeLocalValue(at)
    const ouncesNumber = Number(ounces)
    if (!date) return setError('Please choose a date/time.')
    if (!Number.isFinite(ouncesNumber) || ouncesNumber <= 0)
      return setError('Ounces must be a number greater than 0.')

    onSave?.({
      id: createId(),
      at: date.toISOString(),
      ounces: ouncesNumber,
    })
  }

  return (
    <ScreenShell title="Log Hydration">
      <div className="card">
        <form className="form" onSubmit={onSubmit}>
          <div className="field">
            <label className="label" htmlFor="hydrationAt">
              Date/time
            </label>
            <input
              id="hydrationAt"
              className="input"
              type="datetime-local"
              value={at}
              onChange={(e) => setAt(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label className="label" htmlFor="hydrationOunces">
              Ounces
            </label>
            <input
              id="hydrationOunces"
              className="input"
              type="number"
              inputMode="decimal"
              min="0.1"
              step="0.1"
              value={ounces}
              onChange={(e) => setOunces(e.target.value)}
              placeholder="e.g. 8"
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
