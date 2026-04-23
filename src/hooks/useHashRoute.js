import { useEffect, useMemo, useState } from 'react'
import { hashFromRouteKey, routeKeyFromHash } from '../lib/routes'

export function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash)

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const routeKey = useMemo(() => routeKeyFromHash(hash), [hash])

  function navigate(nextRouteKey) {
    const nextHash = hashFromRouteKey(nextRouteKey)
    if (window.location.hash !== nextHash) window.location.hash = nextHash
  }

  return { routeKey, navigate }
}

