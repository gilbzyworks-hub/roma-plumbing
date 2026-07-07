'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Plus, Minus } from 'lucide-react'
import { FAQS, COMPANY } from '@/constants'
import { fadeUp, staggerChildren, defaultViewport } from '@/lib/animations'

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

function FAQItem({ faq, isOpen, onToggle }: {
  faq: typeof FAQS[0]
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div
      style={{ borderBottom: '1px solid #EEF2F7' }}
      className="last:border-0"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-6 text-left group"
        aria-expanded={isOpen}
      >
        <span
          className="font-semibold text-base transition-colors duration-200"
          style={{ color: isOpen ? '#1B3A6B' : '#374151' }}
        >
          {faq.question}
        </span>
        <div
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
          style={{
            background: isOpen ? '#EFF6FF' : '#F7F9FC',
            border: `1px solid ${isOpen ? '#BFDBFE' : '#E2E8F0'}`,
            color: isOpen ? '#2563EB' : '#94A3B8',
          }}
        >
          {isOpen ? <Minus size={13} /> : <Plus size={13} />}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-sm leading-relaxed pr-12" style={{ color: '#6B7280' }}>
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>('1')

  return (
    <section
      id="faqs"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: '#F7F9FC' }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-[1fr,1.6fr] gap-16 items-start">

          {/* Left */}
          <motion.div
            className="lg:sticky lg:top-28"
            variants={staggerChildren(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
          >
            <motion.div variants={fadeUp} className="flex mb-5">
              <span className="section-label">Common Questions</span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="text-headline mb-5"
              style={{ color: '#0F172A' }}
            >
              Questions?{' '}
              <span className="text-brand-gradient">We&apos;ve got answers.</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-base leading-relaxed mb-8"
              style={{ color: '#6B7280' }}
            >
              Can&apos;t find what you&apos;re looking for? Call or text us directly —
              a real plumber will answer.
            </motion.p>
            <motion.div variants={fadeUp}>
              <a href={`tel:+1${COMPANY.phoneRaw}`} className="btn-primary">
                Call {COMPANY.phone}
              </a>
            </motion.div>
          </motion.div>

          {/* Right — FAQ list */}
          <motion.div
            className="rounded-2xl px-6 md:px-8"
            style={{ background: '#ffffff', border: '1px solid #E2E8F0' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={defaultViewport}
            transition={{ duration: 0.7 }}
          >
            {FAQS.map((faq) => (
              <FAQItem
                key={faq.id}
                faq={faq}
                isOpen={openId === faq.id}
                onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
