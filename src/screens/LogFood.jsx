import ScreenShell from './ScreenShell'
import { useMemo, useState } from 'react'
import { createId } from '../lib/ids'
import { fromDatetimeLocalValue, toDatetimeLocalValue } from '../lib/datetime'

export default function LogFood({ onSave }) {
  const defaultAt = useMemo(() => toDatetimeLocalValue(new Date()), [])
  const [at, setAt] = useState(defaultAt)
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  function onSubmit(e) {
    e.preventDefault()
    setError('')

    const date = fromDatetimeLocalValue(at)
    const desc = description.trim()
    if (!date) return setError('Please choose a date/time.')
    if (!desc) return setError('Please add a short description.')

    onSave?.({
      id: createId(),
      at: date.toISOString(),
      description: desc,
    })
  }

  return (
    <ScreenShell title="Log Food">
      <div className="card">
        <form className="form" onSubmit={onSubmit}>
          <div className="field">
            <label className="label" htmlFor="foodAt">
              Date/time
            </label>
            <input
              id="foodAt"
              className="input"
              type="datetime-local"
              value={at}
              onChange={(e) => setAt(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label className="label" htmlFor="foodDescription">
              Description
            </label>
            <textarea
              id="foodDescription"
              className="textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Oatmeal + berries"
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
