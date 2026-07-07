'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Phone, Calendar, X } from 'lucide-react'
import { COMPANY } from '@/constants'

export function FloatingCTA() {
  const [visible, setVisible] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => { if (!dismissed) setVisible(true) }, 3000)
    const handleScroll = () => { if (window.scrollY > 400 && !dismissed) setVisible(true) }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => { clearTimeout(timer); window.removeEventListener('scroll', handleScroll) }
  }, [dismissed])

  if (dismissed) return null

  return (
    <>
      {/* Mobile sticky bar */}
      <AnimatePresence>
        {visible && (
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-40 sm:hidden"
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <div
              className="px-4 pt-3"
              style={{
                background: 'rgba(255,255,255,0.96)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderTop: '1px solid #E2E8F0',
                boxShadow: '0 -6px 24px rgba(15,23,42,0.08)',
                // Respect the iPhone home indicator / safe area, with a small lift above it.
                paddingBottom: 'calc(12px + env(safe-area-inset-bottom))',
              }}
            >
              <div className="flex gap-3">
                <a
                  href={`tel:+1${COMPANY.phoneRaw}`}
                  className="btn-emergency py-3 text-sm"
                  style={{ flex: '1 1 55%' }}
                >
                  <Phone size={15} />
                  Call Now
                </a>
                <a href="#contact" className="btn-secondary py-3 text-sm" style={{ flex: '1 1 45%' }}>
                  <Calendar size={15} />
                  Book
                </a>
              </div>
              <div className="flex items-center justify-center gap-1.5 mt-2">
                <span className="emergency-dot" style={{ width: '6px', height: '6px' }} />
                <span className="text-xs" style={{ color: '#94A3B8' }}>24/7 Emergency Available</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop floating FAB */}
      <AnimatePresence>
        {visible && (
          <motion.div
            className="fixed bottom-6 right-6 z-40 hidden sm:flex flex-col items-end gap-3"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <motion.button
              onClick={() => { setDismissed(true); setVisible(false) }}
              className="self-end w-6 h-6 rounded-full flex items-center justify-center"
              style={{
                background: 'rgba(15,23,42,0.10)',
                border: '1px solid rgba(15,23,42,0.15)',
                color: '#6B7280',
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={10} />
            </motion.button>

            <AnimatePresence>
              {expanded && (
                <motion.a
                  href="#contact"
                  className="btn-secondary text-sm py-3 px-5 shadow-lg"
                  initial={{ opacity: 0, x: 20, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <Calendar size={15} />
                  Book Appointment
                </motion.a>
              )}
            </AnimatePresence>

            <motion.div className="flex items-center gap-3">
              <AnimatePresence>
                {expanded && (
                  <motion.span
                    className="text-sm font-semibold px-3 py-1.5 rounded-full whitespace-nowrap"
                    style={{
                      background: '#ffffff',
                      border: '1px solid #E2E8F0',
                      color: '#0F172A',
                      boxShadow: '0 4px 20px rgba(15,23,42,0.12)',
                    }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    {COMPANY.phone}
                  </motion.span>
                )}
              </AnimatePresence>

              <motion.button
                onClick={() => setExpanded(!expanded)}
                className="w-14 h-14 rounded-full flex items-center justify-center relative text-white"
                style={{ background: '#E5493A', boxShadow: '0 4px 20px rgba(229,73,58,0.38)' }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
              >
                <span
                  className="absolute inset-0 rounded-full animate-ping opacity-20"
                  style={{ background: '#E5493A' }}
                />
                <Phone size={20} />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
