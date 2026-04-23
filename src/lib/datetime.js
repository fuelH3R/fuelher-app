function pad2(n) {
  return String(n).padStart(2, '0')
}

export function toDatetimeLocalValue(date) {
  const yyyy = date.getFullYear()
  const mm = pad2(date.getMonth() + 1)
  const dd = pad2(date.getDate())
  const hh = pad2(date.getHours())
  const min = pad2(date.getMinutes())
  return `${yyyy}-${mm}-${dd}T${hh}:${min}`
}

export function fromDatetimeLocalValue(value) {
  if (!value) return null
  const [datePart, timePart] = value.split('T')
  if (!datePart || !timePart) return null

  const [y, m, d] = datePart.split('-').map((v) => Number(v))
  const [hh, min] = timePart.split(':').map((v) => Number(v))
  if (!y || !m || !d || Number.isNaN(hh) || Number.isNaN(min)) return null

  return new Date(y, m - 1, d, hh, min)
}

export function localDayKey(date) {
  const yyyy = date.getFullYear()
  const mm = pad2(date.getMonth() + 1)
  const dd = pad2(date.getDate())
  return `${yyyy}-${mm}-${dd}`
}

export function localDayKeyFromIso(isoString) {
  return localDayKey(new Date(isoString))
}

const timeFormatter = new Intl.DateTimeFormat(undefined, {
  hour: 'numeric',
  minute: '2-digit',
})

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
})

export function formatTime(isoString) {
  return timeFormatter.format(new Date(isoString))
}

export function formatShortDate(isoString) {
  return dateFormatter.format(new Date(isoString))
}

