import React, { useState, useMemo } from 'react'
import { APPS, CATEGORIES } from './data/apps'
import Header from './components/Header'
import CategoryTabs from './components/CategoryTabs'
import AppCard from './components/AppCard'
import AppModal from './components/AppModal'

export default function App() {
  const [activeTab, setActiveTab] = useState('all')
  const [search, setSearch] = useState('')
  const [selectedApp, setSelectedApp] = useState(null)

  // Count per category for tab badges
  const counts = useMemo(() => {
    const result = { total: APPS.length }
    CATEGORIES.forEach((cat) => {
      if (cat.id !== 'all') {
        result[cat.id] = APPS.filter((a) => a.category === cat.id).length
      }
    })
    return result
  }, [])

  // Filtered list
  const filtered = useMemo(() => {
    return APPS.filter((app) => {
      const matchesTab = activeTab === 'all' || app.category === activeTab
      const q = search.trim().toLowerCase()
      const matchesSearch =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.tagline.toLowerCase().includes(q) ||
        app.tech?.some((t) => t.toLowerCase().includes(q))
      return matchesTab && matchesSearch
    })
  }, [activeTab, search])

  return (
    <>
      <Header totalCount={APPS.length} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Search */}
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="search"
            placeholder="Search apps, tags…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-gray-900 border border-gray-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
          />
        </div>

        {/* Category Tabs */}
        <CategoryTabs
          active={activeTab}
          onChange={(id) => { setActiveTab(id); setSearch('') }}
          counts={counts}
        />

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((app) => (
              <AppCard key={app.id} app={app} onOpen={setSelectedApp} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-gray-800 flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-gray-400 font-medium">No apps found</p>
            <p className="text-gray-600 text-sm">Try a different search or category.</p>
          </div>
        )}
      </main>

      {/* Add App CTA (bottom right) */}
      <div className="fixed bottom-6 right-6 z-20">
        <a
          href="https://github.com/akdubey707/vercel-holder"
          target="_blank"
          rel="noopener noreferrer"
          title="Add your app — edit src/data/apps.js"
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium shadow-lg shadow-indigo-500/30 transition-all hover:scale-105 active:scale-95"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add App
        </a>
      </div>

      {/* Modal */}
      {selectedApp && (
        <AppModal app={selectedApp} onClose={() => setSelectedApp(null)} />
      )}
    </>
  )
}
