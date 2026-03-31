import React, { useRef } from 'react'
import { CATEGORIES } from '../data/apps'

export default function CategoryTabs({ active, onChange, counts }) {
  const scrollRef = useRef(null)

  return (
    <div
      ref={scrollRef}
      className="flex gap-2 overflow-x-auto pb-1 scrollbar-none"
      role="tablist"
      aria-label="App categories"
    >
      {CATEGORIES.map((cat) => {
        const count = cat.id === 'all' ? counts.total : (counts[cat.id] ?? 0)
        const isActive = active === cat.id

        return (
          <button
            key={cat.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat.id)}
            className={`tab-btn ${isActive ? 'tab-btn-active' : 'tab-btn-inactive'}`}
          >
            {cat.label}
            {count > 0 && (
              <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-gray-700 text-gray-400'
              }`}>
                {count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
