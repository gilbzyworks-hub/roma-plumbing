'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, MapPin, CheckCircle2 } from 'lucide-react'
import { fadeUp, staggerChildren, defaultViewport } from '@/lib/animations'
import { CompareSlider } from '@/components/shared/CompareSlider'

// Image sources are real, royalty-free plumbing-renovation photos (Unsplash),
// each pair matched by project type and lighting. w=1100 keeps them sharp on
// retina/ultrawide while staying web-optimized; next/image handles AVIF/WebP.
const IMG = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1100&q=80`

const PROJECTS = [
  {
    id: 'bathroom-reno',
    title: 'Full Bathroom Renovation',
    location: 'Vaughan, ON',
    before: IMG('1552321554-5fefe8c9ef14'),
    after: IMG('1584622650111-993a426fbf0a'),
    detail: 'Complete plumbing rough-in, new fixtures, custom shower system, and a freestanding tub installation.',
    highlights: ['New rough-in plumbing', 'Custom shower system', 'Freestanding tub'],
  },
  {
    id: 'kitchen-upgrade',
    title: 'Kitchen Plumbing Upgrade',
    location: 'Richmond Hill, ON',
    before: IMG('1556911220-bff31c812dba'),
    after: IMG('1484154218962-a197022b5858'),
    detail: 'New undermount sink, modern faucet, garbage disposal, and re-piping to copper supply lines.',
    highlights: ['Undermount sink', 'Modern faucet', 'Copper re-piping'],
  },
  {
    id: 'vanity-install',
    title: 'Vanity & Sink Installation',
    location: 'Woodbridge, ON',
    before: IMG('1620626011761-996317b8d101'),
    after: IMG('1564540583246-934409427776'),
    detail: 'Double-vanity rough-in, undermount basins, premium faucets, and fully balanced hot/cold supply lines.',
    highlights: ['Double-vanity rough-in', 'Undermount basins', 'Premium faucets'],
  },
]

export function BeforeAfter() {
  const [active, setActive] = useState(0)
  const project = PROJECTS[active]

  return (
    <section
      id="gallery"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: '#F7F9FC' }}
    >
      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12 md:mb-14"
          variants={staggerChildren(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          <motion.div variants={fadeUp} className="flex justify-center mb-5">
            <span className="section-label">Our Work</span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-headline mb-5"
            style={{ color: '#0F172A' }}
          >
            See the difference for yourself
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-lg max-w-2xl mx-auto"
            style={{ color: '#6B7280', lineHeight: 1.65 }}
          >
            Real projects across the GTA. Drag the slider to reveal the
            transformation a licensed plumber makes.
          </motion.p>
        </motion.div>

        {/* Project tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-2.5 mb-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.5 }}
        >
          {PROJECTS.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActive(i)}
              className="text-sm font-semibold rounded-full transition-all"
              style={{
                padding: '10px 20px',
                background: active === i ? 'linear-gradient(135deg, #2563EB 0%, #1B3A6B 100%)' : '#ffffff',
                color: active === i ? '#ffffff' : '#374151',
                border: `1px solid ${active === i ? 'transparent' : '#E2E8F0'}`,
                boxShadow: active === i ? '0 4px 16px rgba(37,99,235,0.28)' : 'none',
              }}
            >
              {p.title}
            </button>
          ))}
        </motion.div>

        {/* Slider + detail */}
        <motion.div
          className="grid lg:grid-cols-[1.7fr,1fr] gap-8 items-stretch"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.6 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{ boxShadow: '0 24px 60px rgba(15,23,42,0.14)', borderRadius: '16px' }}
            >
              <CompareSlider
                beforeSrc={project.before}
                afterSrc={project.after}
                beforeAlt={`${project.title} before Roma Plumbing`}
                afterAlt={`${project.title} after Roma Plumbing`}
                aspectRatio="16 / 11"
              />
            </motion.div>
          </AnimatePresence>

          {/* Detail card */}
          <div
            className="flex flex-col rounded-2xl p-8"
            style={{ background: '#ffffff', border: '1px solid #E2E8F0' }}
          >
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={14} style={{ color: '#2563EB' }} />
              <span className="text-sm font-medium" style={{ color: '#6B7280' }}>{project.location}</span>
            </div>
            <h3 className="font-bold text-2xl tracking-tight mb-4" style={{ color: '#0F172A' }}>
              {project.title}
            </h3>
            <p className="text-sm leading-relaxed mb-7" style={{ color: '#6B7280' }}>
              {project.detail}
            </p>
            <ul className="space-y-3 mb-8">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-sm font-medium" style={{ color: '#374151' }}>
                  <CheckCircle2 size={16} style={{ color: '#10B981', flexShrink: 0 }} />
                  {h}
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn-primary mt-auto w-full">
              Start Your Project
              <ArrowRight size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
