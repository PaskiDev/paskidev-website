/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Articles from './pages/Articles'
import Article from './pages/Article'
import Portfolio from './pages/Portfolio'
import SolarSystemPage from './pages/SolarSystemPage'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<SolarSystemPage />} />
          {/* <Route path="/home" element={<Home />} /> */}
          {/* <Route path="/about" element={<About />} /> */}
          {/* <Route path="/articles" element={<Articles />} /> */}
          {/* <Route path="/articles/:slug" element={<Article />} /> */}
          {/* <Route path="/portfolio" element={<Portfolio />} /> */}
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
