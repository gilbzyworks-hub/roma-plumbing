'use client'

import { motion } from 'motion/react'
import { Star, CheckCircle2, HeartHandshake, CalendarCheck, ShieldCheck, Zap, BadgeDollarSign, Award } from 'lucide-react'
import { COMPANY, WHY_US, TRUST_BADGES } from '@/constants'
import { fadeUp, fadeRight, staggerChildren, defaultViewport } from '@/lib/animations'

const WHY_ICONS = [HeartHandshake, CalendarCheck, ShieldCheck, Zap, BadgeDollarSign, Award]

export function WhyUs() {
  return (
    <section
      id="why-us"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: '#ffffff' }}
    >
      {/* Subtle top divider */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: '#EEF2F7' }} />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 xl:gap-24 items-center">

          {/* Left — content */}
          <motion.div
            variants={staggerChildren(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
          >
            <motion.div variants={fadeUp} className="flex mb-6">
              <span className="section-label">Why Choose Roma</span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="text-headline mb-6"
              style={{ color: '#0F172A' }}
            >
              Plumbing done right —{' '}
              <span className="text-brand-gradient">the first time</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-lg leading-relaxed mb-10"
              style={{ color: '#6B7280' }}
            >
              We&apos;re not a call centre. When you call Roma Plumbing, you reach a real
              plumber who cares about your home as much as you do. That&apos;s what{' '}
              {COMPANY.yearsInBusiness}+ years of family business feels like.
            </motion.p>

            {/* Featured testimonial */}
            <motion.div
              variants={fadeUp}
              className="rounded-2xl p-7 mb-10 relative"
              style={{
                background: '#F7F9FC',
                border: '1px solid #E2E8F0',
              }}
            >
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-base italic leading-relaxed mb-5" style={{ color: '#374151' }}>
                &ldquo;Roma Plumbing did the plumbing for my custom home 15 years ago.
                All plumbing are still running good. Workmanship remains top.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                  style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', color: '#2563EB' }}
                >
                  P
                </div>
                <div>
                  <div className="text-sm font-semibold" style={{ color: '#0F172A' }}>P.L. Kwan</div>
                  <div className="text-xs" style={{ color: '#94A3B8' }}>Custom Home, Concord ON · 15 years ago</div>
                </div>
                <div className="ml-auto flex items-center gap-1.5 text-xs" style={{ color: '#10B981' }}>
                  <CheckCircle2 size={13} />
                  Verified
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <a href={`tel:+1${COMPANY.phoneRaw}`} className="btn-primary">
                Call {COMPANY.phone}
              </a>
              <a href="#contact" className="btn-secondary">
                Free Estimate
              </a>
            </motion.div>
          </motion.div>

          {/* Right — reason grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            variants={staggerChildren(0.06, 0.15)}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
          >
            {WHY_US.map((item, idx) => {
              const Icon = WHY_ICONS[idx] ?? ShieldCheck
              return (
              <motion.div
                key={item.title}
                variants={fadeRight}
                className="card p-7 group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors"
                  style={{ background: '#EFF6FF', border: '1px solid #BFDBFE' }}
                >
                  <Icon size={20} style={{ color: '#2563EB' }} />
                </div>
                <h3
                  className="font-semibold text-base mb-2 tracking-tight"
                  style={{ color: '#0F172A' }}
                >
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#6B7280' }}>
                  {item.description}
                </p>
              </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Trust badges row */}
        <motion.div
          className="mt-20 pt-12"
          style={{ borderTop: '1px solid #EEF2F7' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.7 }}
        >
          <div className="flex flex-wrap justify-center gap-3">
            {TRUST_BADGES.map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-2.5 rounded-full px-5 py-2.5 transition-all"
                style={{ background: '#F7F9FC', border: '1px solid #E2E8F0' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#BFDBFE'
                  e.currentTarget.style.background = '#EFF6FF'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#E2E8F0'
                  e.currentTarget.style.background = '#F7F9FC'
                }}
              >
                <span className="text-base">{badge.icon}</span>
                <span className="text-xs font-medium" style={{ color: '#374151' }}>{badge.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
