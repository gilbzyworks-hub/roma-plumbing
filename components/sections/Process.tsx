'use client'

import { motion } from 'motion/react'
import { PhoneCall, ClipboardCheck, Wrench, ShieldCheck, Clock } from 'lucide-react'
import { PROCESS_STEPS } from '@/constants'
import { fadeUp, staggerChildren, defaultViewport } from '@/lib/animations'

const STEP_ICONS = [PhoneCall, ClipboardCheck, Wrench, ShieldCheck]

export function Process() {
  return (
    <section
      id="process"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: '#0A1A35' }}
    >
      {/* Top line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(37,99,235,0.40), transparent)' }}
      />
      {/* Subtle glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(37,99,235,0.08) 0%, transparent 70%)' }}
      />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          className="mb-16 md:mb-20"
          variants={staggerChildren(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          <motion.div variants={fadeUp} className="flex mb-5">
            <span className="section-label-light">How It Works</span>
          </motion.div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <motion.h2
              variants={fadeUp}
              className="text-headline text-white max-w-md"
            >
              Simple. Transparent.{' '}
              <span className="text-water-gradient">Done Right.</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-lg max-w-sm"
              style={{ color: 'rgba(255,255,255,0.45)' }}
            >
              No surprises, no pressure. Here&apos;s exactly what happens when you hire us.
            </motion.p>
          </div>
        </motion.div>

        {/* Steps */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6"
          variants={staggerChildren(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = STEP_ICONS[idx] ?? Wrench
            return (
            <motion.div
              key={step.step}
              variants={fadeUp}
              className="card-dark p-8 lg:p-9 relative group overflow-hidden rounded-2xl"
            >
              {/* Large decorative step number */}
              <div
                className="absolute -top-6 -right-4 font-black leading-none select-none pointer-events-none"
                style={{ fontSize: '130px', color: 'rgba(255,255,255,0.02)' }}
              >
                {step.step}
              </div>

              {/* Step badge */}
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center font-black text-sm mb-6"
                style={{
                  background: 'linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)',
                  color: '#ffffff',
                  boxShadow: '0 4px 16px rgba(37,99,235,0.30)',
                }}
              >
                {step.step}
              </div>

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{
                  background: 'rgba(37,99,235,0.08)',
                  border: '1px solid rgba(37,99,235,0.18)',
                }}
              >
                <Icon size={20} style={{ color: '#60A5FA' }} />
              </div>

              <h3 className="text-white font-bold text-lg mb-3 tracking-tight">
                {step.title}
              </h3>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: 'rgba(255,255,255,0.42)' }}
              >
                {step.description}
              </p>

              {step.duration && (
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-3.5 py-1.5"
                  style={{
                    background: 'rgba(14,165,233,0.08)',
                    border: '1px solid rgba(14,165,233,0.18)',
                    color: '#38BDF8',
                  }}
                >
                  <Clock size={12} /> {step.duration}
                </div>
              )}

              {/* Connector line between steps (desktop) */}
              {idx < PROCESS_STEPS.length - 1 && (
                <div
                  className="hidden xl:block absolute top-14 -right-3 w-6 h-px"
                  style={{ background: 'rgba(37,99,235,0.25)' }}
                />
              )}
            </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
