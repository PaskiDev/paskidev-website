/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import SolarSystemPage from './pages/SolarSystemPage'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<SolarSystemPage />} />
          <Route path="/about" element={<SolarSystemPage initialDrawer="about" />} />
          <Route path="/devlog" element={<SolarSystemPage initialDrawer="devlog" />} />
          <Route path="/devlog/:id" element={<SolarSystemPage initialDrawer="devlog" />} />
          <Route path="/projects" element={<SolarSystemPage initialDrawer="projects" />} />
          <Route path="/projects/:id" element={<SolarSystemPage initialDrawer="projects" />} />
          <Route path="*" element={<SolarSystemPage />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
