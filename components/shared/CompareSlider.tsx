'use client'

import { useRef, useState, useCallback, useEffect } from 'react'
import Image from 'next/image'
import { MoveHorizontal } from 'lucide-react'

interface CompareSliderProps {
  beforeSrc: string
  afterSrc: string
  beforeAlt: string
  afterAlt: string
  /** CSS aspect-ratio (e.g. "16 / 11"). Keeps a fixed box → no layout shift. */
  aspectRatio?: string
  /** Eager-load (only for above-the-fold sliders). */
  priority?: boolean
}

// Deployment-safe fallbacks (verified plumbing-renovation images) used if a source 404s.
const FALLBACK_AFTER = 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1100&q=80'
const FALLBACK_BEFORE = 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1100&q=80'

/**
 * Interactive before/after comparison slider.
 * Drag the handle (pointer or keyboard) to reveal the "after" image.
 * Both images are full-bleed and clipped with clip-path, so they never
 * squash, stretch, or shift. Reusable across any project gallery.
 */
export function CompareSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  aspectRatio = '16 / 11',
  priority = false,
}: CompareSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(50)
  const [dragging, setDragging] = useState(false)
  const [beforeReady, setBeforeReady] = useState(false)
  const [afterReady, setAfterReady] = useState(false)
  const [before, setBefore] = useState(beforeSrc)
  const [after, setAfter] = useState(afterSrc)

  // Keep state in sync if parent swaps projects.
  useEffect(() => { setBefore(beforeSrc); setBeforeReady(false) }, [beforeSrc])
  useEffect(() => { setAfter(afterSrc); setAfterReady(false) }, [afterSrc])

  const setFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, pct)))
  }, [])

  useEffect(() => {
    if (!dragging) return
    const onMove = (e: PointerEvent) => setFromClientX(e.clientX)
    const onUp = () => setDragging(false)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [dragging, setFromClientX])

  const ready = beforeReady && afterReady
  const imgSizes = '(max-width: 1024px) 100vw, 1100px'

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden select-none rounded-2xl"
      style={{ aspectRatio, touchAction: 'none', cursor: dragging ? 'ew-resize' : 'default' }}
      onPointerDown={(e) => { setDragging(true); setFromClientX(e.clientX) }}
    >
      {/* Loading skeleton */}
      <div
        className="absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity: ready ? 0 : 1,
          background: 'linear-gradient(110deg, #E8EDF3 30%, #F2F5F9 50%, #E8EDF3 70%)',
          backgroundSize: '200% 100%',
          animation: ready ? 'none' : 'compare-shimmer 1.4s ease-in-out infinite',
        }}
      />

      {/* AFTER (base, full-bleed) */}
      <Image
        src={after}
        alt={afterAlt}
        fill
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        quality={80}
        sizes={imgSizes}
        className="object-cover pointer-events-none"
        draggable={false}
        onLoad={() => setAfterReady(true)}
        onError={() => { if (after !== FALLBACK_AFTER) setAfter(FALLBACK_AFTER) }}
      />
      <span
        className="absolute top-4 right-4 z-20 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full pointer-events-none"
        style={{ background: 'rgba(37,99,235,0.92)', color: '#ffffff' }}
      >
        After
      </span>

      {/* BEFORE (full-bleed, clipped to the left of the handle) */}
      <div className="absolute inset-0 z-10 pointer-events-none" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image
          src={before}
          alt={beforeAlt}
          fill
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          quality={80}
          sizes={imgSizes}
          className="object-cover"
          draggable={false}
          onLoad={() => setBeforeReady(true)}
          onError={() => { if (before !== FALLBACK_BEFORE) setBefore(FALLBACK_BEFORE) }}
        />
        <div className="absolute inset-0" style={{ background: 'rgba(15,23,42,0.10)' }} />
        <span
          className="absolute top-4 left-4 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
          style={{ background: 'rgba(15,23,42,0.78)', color: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(4px)' }}
        >
          Before
        </span>
      </div>

      {/* Handle */}
      <div className="absolute top-0 bottom-0 z-30" style={{ left: `${position}%`, transform: 'translateX(-50%)' }}>
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5" style={{ background: 'rgba(255,255,255,0.9)', boxShadow: '0 0 12px rgba(15,23,42,0.3)' }} />
        <button
          type="button"
          aria-label="Drag to compare before and after"
          role="slider"
          aria-valuenow={Math.round(position)}
          aria-valuemin={0}
          aria-valuemax={100}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - 4))
            if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + 4))
          }}
          onPointerDown={(e) => { e.stopPropagation(); setDragging(true) }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center cursor-ew-resize focus:outline-none focus:ring-4"
          style={{ background: '#ffffff', boxShadow: '0 4px 20px rgba(15,23,42,0.35)' }}
        >
          <MoveHorizontal size={18} style={{ color: '#1B3A6B' }} />
        </button>
      </div>

      <style jsx>{`
        @keyframes compare-shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  )
}
