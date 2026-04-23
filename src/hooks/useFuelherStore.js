import { useEffect, useState } from 'react'
import { loadFuelherData, saveFuelherData } from '../lib/storage'

export function useFuelherStore() {
  const [data, setData] = useState(() => loadFuelherData())

  useEffect(() => {
    saveFuelherData(data)
  }, [data])

  useEffect(() => {
    const onStorage = (e) => {
      if (e.storageArea !== window.localStorage) return
      if (!e.key) return
      if (e.key !== 'fuelher_mvp_v1') return
      setData(loadFuelherData())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return { data, setData }
}
