/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import SolarSystem from '../components/SolarSystem'
import FloatingOverlay from '../components/FloatingOverlay'
import '../styles/overlay.css'

function SolarSystemPage() {
  return (
    <>
      <SolarSystem />
      <FloatingOverlay />
    </>
  )
}

export default SolarSystemPage
