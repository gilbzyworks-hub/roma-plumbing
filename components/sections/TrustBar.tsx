'use client'

import { motion } from 'motion/react'
import { Shield, Award, Clock, Star, CheckCircle2 } from 'lucide-react'
import { COMPANY } from '@/constants'
import { defaultViewport } from '@/lib/animations'

const ITEMS = [
  { icon: Shield,       label: 'Licensed & Insured in Ontario',     color: '#2563EB' },
  { icon: Award,        label: `${COMPANY.yearsInBusiness}+ Years Family Business`, color: '#0EA5E9' },
  { icon: Star,         label: `${COMPANY.rating}/5 on Google`,     color: '#F59E0B' },
  { icon: Clock,        label: '24/7 Emergency Response',           color: '#E5493A' },
  { icon: CheckCircle2, label: '100% Satisfaction Guaranteed',      color: '#10B981' },
]

export function TrustBar() {
  return (
    <motion.section
      className="relative"
      style={{ backgroundColor: '#ffffff', borderTop: '1px solid #EEF2F7', borderBottom: '1px solid #EEF2F7' }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={defaultViewport}
      transition={{ duration: 0.6 }}
    >
      <div className="container">
        <div className="py-5 flex flex-wrap items-center justify-center lg:justify-between gap-5 lg:gap-0 divide-x divide-surface-200">
          {ITEMS.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2.5 px-6 lg:first:pl-0 lg:last:pr-0"
            >
              <item.icon size={15} style={{ color: item.color, flexShrink: 0 }} />
              <span
                className="text-sm font-medium whitespace-nowrap"
                style={{ color: '#374151' }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
