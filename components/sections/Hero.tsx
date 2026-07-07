'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Phone, ArrowRight, Star, Shield, Clock, FileCheck2, Users, Timer, BadgeCheck } from 'lucide-react'
import { COMPANY, STATS } from '@/constants'

const TRUST_ITEMS = [
  { icon: Shield,     label: 'Licensed in Ontario' },
  { icon: FileCheck2, label: 'Fully Insured' },
  { icon: Clock,      label: '24/7 Emergency' },
  { icon: Users,      label: 'Family Owned' },
  { icon: Timer,      label: '60–90 min Response' },
  { icon: BadgeCheck, label: 'Workmanship Warranty' },
]

export function Hero() {
  return (
    <section
      aria-label="Hero"
      style={{ minHeight: '92svh', display: 'flex', flexDirection: 'column' }}
    >
      {/* Split Panel Layout */}
      <div className="flex-1 flex flex-col lg:flex-row" style={{ minHeight: '92svh' }}>

        {/* ── Left Content Panel ── */}
        <div
          className="relative flex flex-col justify-center lg:w-[52%] order-2 lg:order-1"
          style={{ backgroundColor: '#ffffff', padding: 'clamp(40px, 6vw, 120px) clamp(24px, 5vw, 80px) clamp(48px, 4vw, 80px)' }}
        >
          {/* Badge */}
          <motion.div
            className="flex mb-7"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2">
              <span className="emergency-dot" />
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: '#E5493A' }}
              >
                Open 24 Hours · {COMPANY.address.city}, Ontario
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="font-black text-display mb-6"
            style={{ color: '#0F172A', maxWidth: '540px' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
          >
            Expert Plumbing<br />
            the{' '}
            <span className="text-brand-gradient">Greater Toronto</span>
            <br />Area Trusts
          </motion.h1>

          {/* Subheading */}
          <motion.p
            className="text-lg mb-8 max-w-md"
            style={{ color: '#6B7280', lineHeight: 1.65 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            Family-owned since {COMPANY.founded}. We handle everything from emergency repairs
            to full bathroom renovations — done right, the first time.
          </motion.p>

          {/* Google stars */}
          <motion.div
            className="flex items-center gap-2.5 mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={15}
                  className={i < Math.floor(COMPANY.rating) ? 'text-yellow-400 fill-yellow-400' : ''}
                  style={i >= Math.floor(COMPANY.rating) ? { color: '#E2E8F0', fill: '#E2E8F0' } : {}}
                />
              ))}
            </div>
            <span style={{ color: '#6B7280', fontSize: '0.875rem' }}>
              <strong style={{ color: '#0F172A' }}>{COMPANY.rating}/5</strong> on Google
              &nbsp;·&nbsp; {COMPANY.reviewCount} verified reviews
            </span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3 mb-12"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <a
              href={`tel:+1${COMPANY.phoneRaw}`}
              className="btn-emergency text-base py-4 px-8"
            >
              <Phone size={18} />
              Call {COMPANY.phone}
            </a>
            <a href="#contact" className="btn-secondary text-base py-4 px-8">
              Free Estimate
              <ArrowRight size={16} />
            </a>
          </motion.div>

          {/* Trust items */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3.5 max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.65 }}
          >
            {TRUST_ITEMS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: '#EFF6FF', border: '1px solid #DBEAFE' }}
                >
                  <Icon size={13} style={{ color: '#2563EB' }} />
                </div>
                <span className="text-sm font-medium leading-tight" style={{ color: '#374151' }}>{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right Photo Panel ── */}
        <div
          className="relative lg:w-[48%] order-1 lg:order-2"
          style={{ minHeight: '55vw', maxHeight: '100svh' }}
        >
          <div className="absolute inset-0 lg:sticky lg:top-0 lg:h-screen">
            <Image
              src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=90"
              alt="Luxury bathroom with premium plumbing fixtures"
              fill
              priority
              quality={90}
              sizes="(max-width: 1024px) 100vw, 48vw"
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
            {/* Subtle left-to-right fade into the content panel */}
            <div
              className="absolute inset-0 hidden lg:block"
              style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.15) 0%, transparent 30%)' }}
            />
            {/* Bottom overlay for stats */}
            <div
              className="absolute bottom-0 left-0 right-0"
              style={{ background: 'linear-gradient(to top, rgba(10,26,53,0.85) 0%, transparent 100%)', height: '220px' }}
            />

            {/* Stats overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4">
                {STATS.map((stat) => (
                  <motion.div
                    key={stat.label}
                    className="text-center"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.0 }}
                  >
                    <div
                      className="font-black text-white"
                      style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', lineHeight: 1, letterSpacing: '-0.04em' }}
                    >
                      {stat.value}{stat.suffix}
                    </div>
                    <div
                      className="mt-1 uppercase tracking-wider font-medium"
                      style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.55)' }}
                    >
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
