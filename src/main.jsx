/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './i18n'
import App from './App.jsx'
import { initLiveCms } from './cms/live.js'

const root = document.getElementById('root')
const tree = (
  <StrictMode>
    <App />
  </StrictMode>
)

// react-snap leaves prerendered HTML inside #root. Hydrate when it exists,
// fall back to fresh render in dev.
if (root.hasChildNodes()) {
  hydrateRoot(root, tree)
} else {
  createRoot(root).render(tree)
}

// Fire-and-forget: overlay the baked EN copy with the live CMS state
initLiveCms()
