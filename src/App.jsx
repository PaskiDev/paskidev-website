/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import SolarSystemPage from './pages/SolarSystemPage'

const SECTIONS = [
  { path: '', drawer: null },
  { path: 'about', drawer: 'about' },
  { path: 'devlog', drawer: 'devlog' },
  { path: 'devlog/:id', drawer: 'devlog' },
  { path: 'projects', drawer: 'projects' },
  { path: 'projects/:id', drawer: 'projects' }
]

const LANGS = ['es', 'ja', 'ca', 'zh', 'ar', 'uk'] // en is the default at /

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* English at root (default) */}
          {SECTIONS.map(s => (
            <Route
              key={`en-${s.path}`}
              path={s.path === '' ? '/' : `/${s.path}`}
              element={<SolarSystemPage initialDrawer={s.drawer} />}
            />
          ))}
          {/* Other languages under /:lang/* */}
          {LANGS.flatMap(lang =>
            SECTIONS.map(s => (
              <Route
                key={`${lang}-${s.path}`}
                path={s.path === '' ? `/${lang}` : `/${lang}/${s.path}`}
                element={<SolarSystemPage initialDrawer={s.drawer} />}
              />
            ))
          )}
          <Route path="*" element={<SolarSystemPage />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
