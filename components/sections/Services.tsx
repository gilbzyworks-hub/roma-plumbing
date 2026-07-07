'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'motion/react'
import { ArrowRight, Wrench, Droplets, Flame, Bath, Building2, AlertTriangle } from 'lucide-react'
import { SERVICES, COMPANY } from '@/constants'
import type { Service } from '@/types'
import { fadeUp, staggerChildren, defaultViewport } from '@/lib/animations'

// Keys must match Service.id exactly (hyphenated) so every card gets its own icon.
const SERVICE_ICONS: Record<string, React.ComponentType<{ size?: number | string; style?: React.CSSProperties }>> = {
  residential: Wrench,
  commercial: Building2,
  emergency: AlertTriangle,
  drain: Droplets,
  'water-heater': Flame,
  renovation: Bath,
}

const otherServices = SERVICES.filter((s) => !s.emergency)

// Responsive sizes: 1 col on mobile, 2 on tablet, 3 on desktop (capped by 1400px container).
const IMG_SIZES = '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw'

/** Service image with a fixed aspect ratio (no CLS) + shimmer skeleton until loaded. */
function ServiceImage({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16 / 10' }}>
      <div
        className="absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity: loaded ? 0 : 1,
          background: 'linear-gradient(110deg, #E8EDF3 30%, #F2F5F9 50%, #E8EDF3 70%)',
          backgroundSize: '200% 100%',
          animation: loaded ? 'none' : 'svc-shimmer 1.4s ease-in-out infinite',
        }}
      />
      <Image
        src={src}
        alt={alt}
        fill
        quality={78}
        sizes={IMG_SIZES}
        loading="lazy"
        className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.06]"
        onLoad={() => setLoaded(true)}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(10,26,53,0.45) 0%, transparent 50%)' }}
      />
    </div>
  )
}

function ServiceCard({ service }: { service: Service }) {
  const IconComp = SERVICE_ICONS[service.id] ?? Wrench
  return (
    <motion.div
      variants={fadeUp}
      className="card group cursor-default flex flex-col h-full overflow-hidden"
    >
      {/* Image (its own overflow-hidden box, so zoom clips but badge does not) */}
      <ServiceImage src={service.image ?? ''} alt={service.title} />

      {/* Content — relative so the badge can overlap the image seam without clipping */}
      <div className="relative flex flex-col flex-1 px-7 pb-8 pt-9">
        {/* Premium glass icon badge — overlaps the image seam, identical on every card */}
        <div
          className="absolute -top-6 left-7 w-9 h-9 rounded-xl flex items-center justify-center"
          style={{
            background: 'rgba(255,255,255,0.94)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.95)',
            boxShadow: '0 8px 22px rgba(15,23,42,0.16), 0 2px 5px rgba(15,23,42,0.10)',
          }}
        >
          <IconComp size={16} style={{ color: '#2563EB' }} />
        </div>

        <h3 className="font-bold text-xl mb-3 tracking-tight" style={{ color: '#0F172A' }}>
          {service.title}
        </h3>
        <p className="text-sm mb-6" style={{ color: '#475569', lineHeight: 1.7 }}>
          {service.description}
        </p>

        <ul className="space-y-2 mb-7">
          {service.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: '#374151' }}>
              <div
                className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: '#EFF6FF' }}
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#2563EB' }} />
              </div>
              {f}
            </li>
          ))}
        </ul>

        {/* mt-auto pins the CTA to the bottom → all cards align regardless of text length */}
        <div
          className="mt-auto flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3"
          style={{ color: '#2563EB' }}
        >
          <span>Get a Quote</span>
          <ArrowRight size={14} />
        </div>
      </div>
    </motion.div>
  )
}

export function Services() {
  return (
    <section
      id="services"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: '#F7F9FC' }}
    >
      <style>{`@keyframes svc-shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }`}</style>

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14 md:mb-18"
          variants={staggerChildren(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          <motion.div variants={fadeUp} className="flex justify-center mb-5">
            <span className="section-label">Our Services</span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-headline mb-5"
            style={{ color: '#0F172A' }}
          >
            Complete Plumbing Solutions
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-lg max-w-2xl mx-auto"
            style={{ color: '#6B7280', lineHeight: 1.65 }}
          >
            From emergency repairs to full custom-home builds — every job gets
            our same commitment to quality, done by our own licensed team.
          </motion.p>
        </motion.div>

        {/* Services Grid — 1 col mobile · 2 col tablet · 3 col desktop */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch"
          variants={staggerChildren(0.07, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          {otherServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm mb-5" style={{ color: '#94A3B8' }}>
            Not sure what you need? Talk to a licensed plumber.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#contact" className="btn-primary">
              Get a Free Estimate
              <ArrowRight size={16} />
            </a>
            <a href={`tel:+1${COMPANY.phoneRaw}`} className="btn-secondary">
              Call {COMPANY.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
