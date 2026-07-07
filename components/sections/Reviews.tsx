'use client'

import { motion } from 'motion/react'
import { Star, CheckCircle2 } from 'lucide-react'
import { REVIEWS, COMPANY } from '@/constants'
import { fadeUp, staggerChildren, defaultViewport } from '@/lib/animations'

function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? 'text-yellow-400 fill-yellow-400' : ''}
          style={i >= rating ? { color: '#E2E8F0', fill: '#E2E8F0' } : {}}
        />
      ))}
    </div>
  )
}

export function Reviews() {
  const [featured, ...rest] = REVIEWS

  return (
    <section
      id="reviews"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: '#ffffff' }}
    >
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: '#EEF2F7' }} />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          className="mb-14 md:mb-16"
          variants={staggerChildren(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          <motion.div variants={fadeUp} className="flex mb-5">
            <span className="section-label">What Clients Say</span>
          </motion.div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <motion.h2
              variants={fadeUp}
              className="text-headline max-w-md"
              style={{ color: '#0F172A' }}
            >
              Trusted by GTA{' '}
              <span className="text-brand-gradient">homeowners</span>
            </motion.h2>
            <motion.div variants={fadeUp} className="flex items-center gap-3">
              <Stars rating={Math.floor(COMPANY.rating)} size={18} />
              <span style={{ color: '#6B7280', fontSize: '0.9375rem' }}>
                <strong style={{ color: '#0F172A' }}>{COMPANY.rating}</strong>/5 on Google
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* Featured review */}
        {featured && (
          <motion.div
            className="rounded-2xl p-8 lg:p-10 mb-6 relative overflow-hidden"
            style={{ background: '#F7F9FC', border: '1px solid #E2E8F0' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={defaultViewport}
            transition={{ duration: 0.7 }}
          >
            {/* Decorative quote mark */}
            <div
              className="absolute -top-4 left-8 select-none pointer-events-none"
              style={{ fontSize: '8rem', color: '#EFF6FF', fontFamily: 'Georgia, serif', lineHeight: 1 }}
            >
              &ldquo;
            </div>
            <div className="relative z-10">
              <Stars rating={featured.rating} size={18} />
              <p
                className="font-light italic leading-relaxed mt-5 mb-6 max-w-3xl"
                style={{
                  fontSize: 'clamp(1.1rem, 2.2vw, 1.5rem)',
                  color: '#374151',
                }}
              >
                &ldquo;{featured.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 flex-wrap">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0"
                  style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', color: '#2563EB' }}
                >
                  {featured.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-sm" style={{ color: '#0F172A' }}>{featured.name}</div>
                  <div className="text-sm" style={{ color: '#94A3B8' }}>
                    {featured.location} · {featured.date}
                  </div>
                </div>
                {featured.verified && (
                  <div className="ml-auto flex items-center gap-1.5 text-xs" style={{ color: '#10B981' }}>
                    <CheckCircle2 size={14} />
                    Verified Google Review
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Supporting reviews */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          variants={staggerChildren(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          {rest.slice(0, 3).map((review) => (
            <motion.div
              key={review.id}
              variants={fadeUp}
              className="card p-6 lg:p-7 group"
            >
              <div className="flex items-start justify-between mb-4">
                <Stars rating={review.rating} />
                <span
                  className="text-lg font-black"
                  style={{ color: '#E2E8F0' }}
                >
                  G
                </span>
              </div>
              <p
                className="text-sm leading-relaxed mb-5 italic line-clamp-4"
                style={{ color: '#6B7280' }}
              >
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0"
                  style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', color: '#2563EB' }}
                >
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-medium" style={{ color: '#374151' }}>{review.name}</div>
                  <div className="text-xs" style={{ color: '#94A3B8' }}>
                    {review.location} · {review.date}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
        >
          <a href="#contact" className="btn-primary">
            Book Your Service Today
          </a>
        </motion.div>
      </div>
    </section>
  )
}
