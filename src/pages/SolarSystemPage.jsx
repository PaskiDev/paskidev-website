/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useState } from 'react'
import SolarSystem from '../components/SolarSystem'
import Console from '../components/Console'

function SolarSystemPage() {
  const [api, setApi] = useState(null)
  return (
    <>
      <SolarSystem onReady={setApi} />
      <Console api={api} />
    </>
  )
}

export default SolarSystemPage
