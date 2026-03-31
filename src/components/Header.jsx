import React from 'react'

export default function Header({ totalCount }) {
  return (
    <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-md sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <rect x="2" y="3" width="20" height="14" rx="2" strokeWidth={1.5} />
              <path d="M8 21h8M12 17v4" strokeWidth={1.5} strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h1 className="text-base font-bold text-white leading-tight">App Showcase</h1>
            <p className="text-xs text-gray-500 leading-tight">Vercel-hosted projects</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="badge bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs px-3 py-1">
            {totalCount} {totalCount === 1 ? 'app' : 'apps'}
          </span>
        </div>
      </div>
    </header>
  )
}
