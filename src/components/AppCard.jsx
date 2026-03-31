import React from 'react'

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

export default function AppCard({ app, onOpen }) {
  return (
    <div className="card flex flex-col animate-slide-up">
      {/* Screenshot */}
      <button
        className="relative w-full aspect-video bg-gray-800 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        onClick={() => onOpen(app)}
        aria-label={`Open details for ${app.name}`}
      >
        {app.screenshot ? (
          <img
            src={app.screenshot}
            alt={`${app.name} screenshot`}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto rounded-xl bg-indigo-500/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <rect x="2" y="3" width="20" height="14" rx="2" strokeWidth={1.5} />
                  <path d="M8 21h8M12 17v4" strokeWidth={1.5} />
                </svg>
              </div>
              <p className="text-xs text-gray-500">No screenshot</p>
            </div>
          </div>
        )}

        {/* Status badge overlay */}
        <div className="absolute top-2 right-2">
          <span className={`badge ${STATUS_STYLES[app.status] || STATUS_STYLES.wip}`}>
            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 inline-block ${STATUS_DOTS[app.status] || STATUS_DOTS.wip}`} />
            {app.status}
          </span>
        </div>
      </button>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div>
          <h3 className="font-semibold text-gray-100 text-base leading-tight">{app.name}</h3>
          <p className="text-sm text-gray-400 mt-1 line-clamp-2">{app.tagline}</p>
        </div>

        {/* Tech badges */}
        {app.tech?.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {app.tech.map((t) => (
              <span key={t} className="badge bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 mt-auto pt-1">
          <button
            onClick={() => onOpen(app)}
            className="flex-1 text-center text-sm font-medium px-3 py-2 rounded-xl bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
          >
            Details
          </button>
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center text-sm font-medium px-3 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-colors flex items-center justify-center gap-1.5"
          >
            Visit
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}
