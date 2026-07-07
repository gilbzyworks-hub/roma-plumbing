'use client'

import { motion } from 'motion/react'
import { MapPin, ArrowRight } from 'lucide-react'
import { SERVICE_AREAS, COMPANY } from '@/constants'
import { fadeUp, staggerChildren, defaultViewport } from '@/lib/animations'
import { CoverageMap } from '@/components/shared/CoverageMap'

export function ServiceAreas() {
  return (
    <section
      id="service-areas"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: '#0A1A35' }}
    >
      {/* Blueprint dot grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }}
      />
      {/* Blue glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(37,99,235,0.08) 0%, transparent 70%)' }}
      />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-[1fr,1.4fr] gap-14 xl:gap-24 items-start">

          {/* Left — headline + office card */}
          <motion.div
            variants={staggerChildren(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:sticky lg:top-28"
          >
            <motion.div variants={fadeUp} className="flex mb-6">
              <span className="section-label-light">Where We Work</span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="text-headline text-white mb-6"
            >
              Serving all of the{' '}
              <span className="text-water-gradient">Greater Toronto</span>{' '}
              Area
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-lg leading-relaxed mb-10"
              style={{ color: 'rgba(255,255,255,0.50)' }}
            >
              Based in Concord, Ontario — we cover the full GTA with fast dispatch,
              deep local knowledge, and the same reliability no matter where you are.
            </motion.p>

            {/* Coverage stats */}
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-3 gap-4 mb-10"
            >
              {[
                { value: '50+', label: 'Communities' },
                { value: '60', label: 'Min Response' },
                { value: '15+', label: 'Years Local' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="card-dark rounded-xl p-4 text-center"
                >
                  <div
                    className="font-black text-white"
                    style={{ fontSize: '1.625rem', lineHeight: 1, letterSpacing: '-0.03em' }}
                  >
                    {s.value}
                  </div>
                  <div
                    className="text-xs mt-1 uppercase tracking-wider"
                    style={{ color: 'rgba(255,255,255,0.35)' }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Office card */}
            <motion.a
              variants={fadeUp}
              href={COMPANY.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 group text-left rounded-2xl p-5 transition-all mb-8"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(37,99,235,0.35)'
                e.currentTarget.style.background = 'rgba(37,99,235,0.06)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(37,99,235,0.12)', border: '1px solid rgba(37,99,235,0.22)' }}
              >
                <MapPin size={17} style={{ color: '#60A5FA' }} />
              </div>
              <div>
                <div className="text-white font-semibold text-sm mb-1">Our Office</div>
                <div className="text-sm mb-2" style={{ color: 'rgba(255,255,255,0.45)' }}>
                  {COMPANY.address.full}
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium" style={{ color: '#60A5FA' }}>
                  <span>View on Google Maps</span>
                  <ArrowRight size={11} />
                </div>
              </div>
            </motion.a>

            <motion.div variants={fadeUp}>
              <a href="#contact" className="btn-primary">
                Check Your Area
                <ArrowRight size={16} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right — coverage map + location grid */}
          <motion.div
            variants={staggerChildren(0.04, 0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
          >
            <motion.div variants={fadeUp} className="mb-10">
              <CoverageMap />
            </motion.div>

            {/* Section dividers for GTA zones */}
            {[
              { zone: 'Vaughan & York Region', areas: SERVICE_AREAS.filter(a => ['vaughan', 'concord', 'woodbridge', 'maple', 'thornhill', 'kleinburg'].includes(a.id)) },
              { zone: 'Richmond Hill & Markham', areas: SERVICE_AREAS.filter(a => ['richmond-hill', 'markham', 'aurora', 'newmarket', 'stouffville'].includes(a.id)) },
              { zone: 'Toronto & West GTA', areas: SERVICE_AREAS.filter(a => !['vaughan', 'concord', 'woodbridge', 'maple', 'thornhill', 'kleinburg', 'richmond-hill', 'markham', 'aurora', 'newmarket', 'stouffville'].includes(a.id)) },
            ].filter(zone => zone.areas.length > 0).map((zone, zi) => (
              <motion.div key={zone.zone} variants={fadeUp} className={zi > 0 ? 'mt-8' : ''}>
                <div
                  className="text-xs font-bold uppercase tracking-widest mb-4"
                  style={{ color: 'rgba(255,255,255,0.30)' }}
                >
                  {zone.zone}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {zone.areas.map((area) => (
                    <div
                      key={area.id}
                      className="flex items-center gap-2 transition-all cursor-default"
                      style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.10)',
                        borderRadius: '10px',
                        padding: '8px 16px',
                        color: 'rgba(255,255,255,0.65)',
                        fontSize: '0.875rem',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(37,99,235,0.12)'
                        e.currentTarget.style.borderColor = 'rgba(37,99,235,0.30)'
                        e.currentTarget.style.color = '#ffffff'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'
                        e.currentTarget.style.color = 'rgba(255,255,255,0.65)'
                      }}
                    >
                      <MapPin size={11} style={{ color: '#60A5FA', flexShrink: 0 }} />
                      <span className="font-medium">{area.name}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* "Don't see your city?" callout */}
            <motion.div
              variants={fadeUp}
              className="mt-8 rounded-xl p-5 flex items-center justify-between gap-4"
              style={{ border: '1px solid rgba(37,99,235,0.20)', background: 'rgba(37,99,235,0.05)' }}
            >
              <div>
                <div className="text-white font-semibold text-sm mb-0.5">
                  Don&apos;t see your city?
                </div>
                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.40)' }}>
                  We may still serve your area — just ask.
                </div>
              </div>
              <a
                href={`tel:+1${COMPANY.phoneRaw}`}
                className="text-sm font-bold flex-shrink-0 transition-colors"
                style={{ color: '#60A5FA' }}
                onMouseEnter={(e) => { (e.target as HTMLAnchorElement).style.color = '#93C5FD' }}
                onMouseLeave={(e) => { (e.target as HTMLAnchorElement).style.color = '#60A5FA' }}
              >
                {COMPANY.phone}
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
