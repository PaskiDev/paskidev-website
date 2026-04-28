/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useState } from 'react'
import SolarSystem from '../components/SolarSystem'
import Console from '../components/Console'
import Menu from '../components/Menu'
import Logo from '../components/Logo'
import Stack from '../components/Stack'
import LangSwitcher from '../components/LangSwitcher'
import Copyright from '../components/Copyright'
import CookieNotice from '../components/CookieNotice'
import Visitors from '../components/Visitors'

function SolarSystemPage({ initialDrawer = null }) {
  const [api, setApi] = useState(null)
  return (
    <>
      <SolarSystem onReady={setApi} />
      <Logo />
      <LangSwitcher />
      <Console api={api} />
      <Menu initialDrawer={initialDrawer} />
      <Visitors />
      <Stack />
      <Copyright />
      <CookieNotice />
    </>
  )
}

export default SolarSystemPage
