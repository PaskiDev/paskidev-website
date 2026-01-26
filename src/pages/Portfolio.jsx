/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

function Portfolio() {
  return (
    <div className="min-h-screen bg-white p-8">
      <h1 className="text-4xl font-bold mb-4">Portfolio</h1>
      <p className="text-lg text-gray-600">This is the portfolio page.</p>
      <div className="mt-8">
        <a 
          href="/solar-system" 
          className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
        >
          Check out the Solar System →
        </a>
      </div>
    </div>
  )
}

export default Portfolio
