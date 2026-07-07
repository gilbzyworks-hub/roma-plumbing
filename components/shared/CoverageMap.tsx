'use client'

import { motion } from 'motion/react'
import { MapPin } from 'lucide-react'

/**
 * Stylized GTA coverage map. Concentric rings communicate response radius
 * from the office; dots mark major serviced cities. Reusable — swap CITIES
 * and the HQ label for any future client.
 */
const HQ = { x: 50, y: 38, label: 'Concord HQ' }

const CITIES = [
  { x: 47, y: 30, label: 'Vaughan' },
  { x: 65, y: 33, label: 'Richmond Hill' },
  { x: 75, y: 42, label: 'Markham' },
  { x: 57, y: 52, label: 'North York' },
  { x: 30, y: 34, label: 'Brampton' },
  { x: 33, y: 56, label: 'Mississauga' },
  { x: 54, y: 62, label: 'Toronto' },
]

export function CoverageMap() {
  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl"
      style={{
        aspectRatio: '4 / 3',
        background: 'linear-gradient(160deg, #0C2143 0%, #081730 100%)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.10] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.7) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />

      <svg viewBox="0 0 100 75" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="cov" cx="50%" cy="50%" r="62%">
            <stop offset="0%" stopColor="rgba(37,99,235,0.40)" />
            <stop offset="55%" stopColor="rgba(37,99,235,0.12)" />
            <stop offset="100%" stopColor="rgba(37,99,235,0)" />
          </radialGradient>
        </defs>

        {/* Coverage glow */}
        <circle cx={HQ.x} cy={HQ.y} r="42" fill="url(#cov)" />

        {/* Range rings */}
        {[16, 27, 38].map((r) => (
          <circle
            key={r}
            cx={HQ.x}
            cy={HQ.y}
            r={r}
            fill="none"
            stroke="rgba(96,165,250,0.28)"
            strokeWidth="0.3"
            strokeDasharray="1.4 1.4"
          />
        ))}

        {/* Connection lines */}
        {CITIES.map((c) => (
          <line
            key={`l-${c.label}`}
            x1={HQ.x}
            y1={HQ.y}
            x2={c.x}
            y2={c.y}
            stroke="rgba(96,165,250,0.20)"
            strokeWidth="0.25"
          />
        ))}

        {/* City dots */}
        {CITIES.map((c, i) => (
          <motion.circle
            key={`d-${c.label}`}
            cx={c.x}
            cy={c.y}
            r="1.1"
            fill="#60A5FA"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.08, duration: 0.4 }}
          />
        ))}
      </svg>

      {/* City labels (HTML for crisp text) */}
      {CITIES.map((c) => (
        <span
          key={`t-${c.label}`}
          className="absolute text-[10px] md:text-xs font-medium whitespace-nowrap pointer-events-none"
          style={{
            left: `${c.x}%`,
            top: `${c.y}%`,
            transform: 'translate(8px, -50%)',
            color: 'rgba(255,255,255,0.55)',
          }}
        >
          {c.label}
        </span>
      ))}

      {/* HQ marker */}
      <div
        className="absolute flex items-center gap-2"
        style={{ left: `${HQ.x}%`, top: `${HQ.y}%`, transform: 'translate(-50%, -50%)' }}
      >
        <div className="relative flex items-center justify-center">
          <span className="absolute w-9 h-9 rounded-full animate-ping" style={{ background: 'rgba(37,99,235,0.35)' }} />
          <div
            className="relative w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #2563EB 0%, #1B3A6B 100%)', boxShadow: '0 4px 14px rgba(37,99,235,0.5)' }}
          >
            <MapPin size={15} style={{ color: '#fff' }} />
          </div>
        </div>
      </div>

      {/* Legend */}
      <div
        className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl px-4 py-2.5"
        style={{ background: 'rgba(8,23,48,0.7)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(6px)' }}
      >
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: '#60A5FA' }} />
          <span className="text-[11px] md:text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Serviced communities
          </span>
        </div>
        <span className="text-[11px] md:text-xs font-semibold" style={{ color: '#60A5FA' }}>
          ~50&nbsp;km response radius
        </span>
      </div>
    </div>
  )
}
