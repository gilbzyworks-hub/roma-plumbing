'use client'

import { MapPin } from 'lucide-react'

/**
 * Stylized neighbourhood location map for the Contact section.
 * Renders with zero external dependencies (deployment-safe, no API key).
 *
 * To use a live Google Map instead, replace the inner markup with:
 *   <iframe src={`https://www.google.com/maps/embed/v1/place?key=${KEY}&q=${encodeURIComponent(address)}`} ... />
 * (requires a Google Maps Embed API key).
 */
export function LocationMap({ address }: { address: string }) {
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: 420, background: 'linear-gradient(160deg, #EEF3F8 0%, #E3EAF3 100%)' }}
      aria-label={`Map showing approximate location of ${address}`}
    >
      <svg viewBox="0 0 800 420" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        {/* Land blocks */}
        <g fill="#E7EDF5">
          <rect x="40" y="40" width="220" height="120" rx="6" />
          <rect x="300" y="30" width="180" height="90" rx="6" />
          <rect x="540" y="50" width="220" height="130" rx="6" />
          <rect x="60" y="240" width="200" height="140" rx="6" />
          <rect x="560" y="250" width="200" height="130" rx="6" />
        </g>
        {/* Park */}
        <rect x="300" y="250" width="170" height="120" rx="8" fill="#DCEAD9" />
        <text x="385" y="315" textAnchor="middle" fontSize="13" fill="#9FB39A" fontWeight="600">Park</text>

        {/* Roads */}
        <g stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round">
          <line x1="0" y1="200" x2="800" y2="200" />
          <line x1="285" y1="0" x2="285" y2="420" />
          <line x1="515" y1="0" x2="515" y2="420" />
        </g>
        <g stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round">
          <line x1="0" y1="100" x2="800" y2="100" />
          <line x1="0" y1="320" x2="800" y2="320" />
          <line x1="120" y1="0" x2="120" y2="420" />
          <line x1="680" y1="0" x2="680" y2="420" />
        </g>
        {/* Road centre dashes */}
        <line x1="0" y1="200" x2="800" y2="200" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="10 12" />
        <line x1="400" y1="0" x2="400" y2="420" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="10 12" opacity="0" />
      </svg>

      {/* Pin (centred on the main intersection) */}
      <div className="absolute" style={{ left: '50%', top: '47.6%', transform: 'translate(-50%, -100%)' }}>
        <div className="relative flex flex-col items-center">
          <span
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full animate-ping"
            style={{ background: 'rgba(229,73,58,0.30)' }}
          />
          <div
            className="relative w-11 h-11 rounded-full flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #E5493A 0%, #C93A2E 100%)', boxShadow: '0 8px 22px rgba(229,73,58,0.45)' }}
          >
            <MapPin size={18} style={{ color: '#fff' }} />
          </div>
          <div className="w-2.5 h-2.5 rounded-full -mt-1" style={{ background: 'rgba(15,23,42,0.18)', filter: 'blur(1px)' }} />
        </div>
      </div>
    </div>
  )
}
