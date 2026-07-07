'use client'

import { motion } from 'motion/react'
import { Phone, Clock, UserCheck, DollarSign } from 'lucide-react'
import { COMPANY } from '@/constants'
import { defaultViewport } from '@/lib/animations'

const FEATURES = [
  { icon: Clock,      label: '60–90 min response',   sub: 'In our primary service area' },
  { icon: DollarSign, label: 'No extra fees',         sub: 'Nights, weekends, holidays' },
  { icon: UserCheck,  label: 'Licensed plumber',      sub: 'Not a dispatcher — a real tech' },
  { icon: Phone,      label: 'Real person answers',   sub: 'Every call, every time' },
]

export function Emergency() {
  return (
    <section
      id="emergency"
      className="relative overflow-hidden"
      style={{ backgroundColor: '#0A1A35' }}
    >
      {/* Subtle red glow at top */}
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #E5493A, transparent)',
        }}
      />
      <div
        className="absolute -top-40 right-1/4 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(229,73,58,0.08) 0%, transparent 70%)' }}
      />

      <motion.div
        className="container py-20 lg:py-28 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={defaultViewport}
        transition={{ duration: 0.7 }}
      >
        <div className="grid lg:grid-cols-[1.1fr,1fr] gap-14 lg:gap-20 items-center">

          {/* Left: Text */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <span className="section-label-coral">24/7 Emergency Service</span>
            </div>

            <h2
              className="text-headline text-white mb-5"
              style={{ color: '#ffffff' }}
            >
              Plumbing crisis?<br />
              <span style={{ color: '#F87171' }}>We&apos;re on the way.</span>
            </h2>
            <p
              className="text-lg leading-relaxed mb-10 max-w-lg"
              style={{ color: 'rgba(255,255,255,0.55)' }}
            >
              Burst pipe, flooding, no hot water, sewer backup — every minute counts.
              A licensed plumber answers immediately and dispatches fast.
              No voicemail. No callback queues. No after-hours surcharges.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href={`tel:+1${COMPANY.phoneRaw}`}
                className="btn-emergency text-base py-4 px-8"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Phone size={18} />
                Call {COMPANY.phone}
              </motion.a>
              <a href="#contact" className="btn-ghost-white text-base py-4 px-8">
                Schedule Service
              </a>
            </div>
            <p className="text-xs mt-4" style={{ color: 'rgba(255,255,255,0.25)' }}>
              Available 24 hours · 7 days a week · 365 days a year
            </p>
          </div>

          {/* Right: Feature cards */}
          <div className="grid grid-cols-2 gap-4">
            {FEATURES.map((feat) => (
              <div
                key={feat.label}
                className="card-dark p-6 rounded-2xl"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: 'rgba(229,73,58,0.12)', border: '1px solid rgba(229,73,58,0.22)' }}
                >
                  <feat.icon size={16} style={{ color: '#F87171' }} />
                </div>
                <div className="text-white font-semibold text-sm mb-1.5">{feat.label}</div>
                <div className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  {feat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(229,73,58,0.25), transparent)' }}
      />
    </section>
  )
}
