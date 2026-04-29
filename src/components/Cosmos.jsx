/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 *
 * Cosmos picks one of two scenes per visit: a procedural solar system, or a
 * procedural galaxy. Both expose the same imperative API (regenerate, status,
 * etc.) so the in-page Console keeps working without knowing which is on.
 */

import { lazy, Suspense, useCallback, useEffect, useState } from 'react'

const SolarSystem = lazy(() => import('./SolarSystem'))
const Galaxy = lazy(() => import('./Galaxy'))

const COSMOS_TYPES = {
  SYSTEM: 'system',
  GALAXY: 'galaxy'
}

const pickRandomCosmos = () => (Math.random() < 0.7 ? COSMOS_TYPES.SYSTEM : COSMOS_TYPES.GALAXY)

function Cosmos({ onReady }) {
  const [cosmos, setCosmos] = useState(() => pickRandomCosmos())
  const [innerApi, setInnerApi] = useState(null)

  // Wrap inner API + add cosmos switching
  useEffect(() => {
    if (!onReady) return
    onReady({
      regenerate: () => innerApi?.regenerate?.(),
      setSystemType: (t) => innerApi?.setSystemType?.(t) ?? false,
      setGalaxyType: (t) => innerApi?.setGalaxyType?.(t) ?? false,
      spawnComet: () => innerApi?.spawnComet?.(),
      getSystemType: () => innerApi?.getSystemType?.() ?? null,
      getGalaxyType: () => innerApi?.getGalaxyType?.() ?? null,
      getPlanetCount: () => innerApi?.getPlanetCount?.() ?? 0,
      getCosmos: () => cosmos,
      setCosmos: (target) => {
        if (target === 'random' || target === null) {
          setCosmos(pickRandomCosmos())
          return true
        }
        if (target !== COSMOS_TYPES.SYSTEM && target !== COSMOS_TYPES.GALAXY) return false
        setCosmos(target)
        return true
      }
    })
  }, [onReady, innerApi, cosmos])

  const handleInnerReady = useCallback((api) => setInnerApi(api), [])

  return (
    <Suspense fallback={null}>
      {cosmos === COSMOS_TYPES.GALAXY
        ? <Galaxy onReady={handleInnerReady} />
        : <SolarSystem onReady={handleInnerReady} />}
    </Suspense>
  )
}

export default Cosmos
