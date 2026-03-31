import React, { useEffect } from 'react'

const STATUS_STYLES = {
  live:  'bg-emerald-500/15 text-emerald-400',
  beta:  'bg-amber-500/15  text-amber-400',
  wip:   'bg-gray-500/15   text-gray-400',
}

const STATUS_DOTS = {
  live:  'bg-emerald-400',
  beta:  'bg-amber-400',
  wip:   'bg-gray-400',
}

export default function AppModal({ app, onClose }) {
  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  if (!app) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={app.name}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative w-full max-w-2xl bg-gray-900 rounded-2xl border border-gray-800 shadow-2xl overflow-hidden animate-slide-up max-h-[90vh] flex flex-col">
        {/* Screenshot */}
        <div className="relative w-full aspect-video bg-gray-800 shrink-0">
          {app.screenshot ? (
            <img
              src={app.screenshot}
              alt={`${app.name} screenshot`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-500/20 flex items-center justify-center">
                  <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <rect x="2" y="3" width="20" height="14" rx="2" strokeWidth={1.5} />
                    <path d="M8 21h8M12 17v4" strokeWidth={1.5} />
                  </svg>
                </div>
                <p className="text-sm text-gray-500">No screenshot provided</p>
              </div>
            </div>
          )}

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition-colors"
            aria-label="Close"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <h2 className="text-xl font-bold text-white">{app.name}</h2>
              <p className="text-gray-400 text-sm mt-0.5">{app.tagline}</p>
            </div>
            <span className={`badge shrink-0 ${STATUS_STYLES[app.status] || STATUS_STYLES.wip}`}>
              <span className={`w-1.5 h-1.5 rounded-full mr-1.5 inline-block ${STATUS_DOTS[app.status] || STATUS_DOTS.wip}`} />
              {app.status}
            </span>
          </div>

          <p className="text-gray-300 text-sm leading-relaxed">{app.description}</p>

          {/* Tech stack */}
          {app.tech?.length > 0 && (
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider font-medium mb-2">Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {app.tech.map((t) => (
                  <span key={t} className="badge bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-sm px-3 py-1">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* URL */}
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium mb-2">Deployment URL</p>
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 text-sm break-all underline underline-offset-2"
            >
              {app.url}
            </a>
          </div>

          {/* CTA */}
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors"
          >
            Open App
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}
