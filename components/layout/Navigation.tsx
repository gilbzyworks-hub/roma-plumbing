'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react'
import { Phone, Menu, X, ChevronRight } from 'lucide-react'
import { COMPANY, NAV_ITEMS } from '@/constants'

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 60)
  })

  const handleNavClick = useCallback((href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map(item => item.href.replace('#', ''))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection('#' + entry.target.id)
        })
      },
      { rootMargin: '-30% 0px -60% 0px' }
    )
    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
        style={isScrolled ? {
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          backgroundColor: 'rgba(255,255,255,0.92)',
          borderBottom: '1px solid rgba(15,23,42,0.08)',
          boxShadow: '0 1px 24px rgba(15,23,42,0.07)',
        } : {
          backgroundColor: 'transparent',
        }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="container">
          <div className="flex items-center justify-between" style={{ height: '72px' }}>

            {/* Logo */}
            <motion.a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div
                className="relative w-9 h-9 rounded-lg flex items-center justify-center font-black text-sm text-white"
                style={{ background: 'linear-gradient(135deg, #2563EB 0%, #1B3A6B 100%)' }}
              >
                R
              </div>
              <div>
                <div
                  className="font-bold text-sm tracking-tight leading-none"
                  style={{ color: '#0F172A' }}
                >
                  ROMA
                </div>
                <div
                  className="text-[10px] tracking-widest uppercase leading-none mt-0.5"
                  style={{ color: '#6B7280' }}
                >
                  Plumbing Limited
                </div>
              </div>
            </motion.a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="px-4 py-2 text-sm font-medium rounded-full transition-all duration-200"
                  style={{
                    color: activeSection === item.href ? '#2563EB' : '#374151',
                    background: activeSection === item.href ? '#EFF6FF' : 'transparent',
                  }}
                  onMouseEnter={(e) => {
                    if (activeSection !== item.href) {
                      (e.target as HTMLButtonElement).style.color = '#1B3A6B'
                      ;(e.target as HTMLButtonElement).style.background = '#F7F9FC'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeSection !== item.href) {
                      (e.target as HTMLButtonElement).style.color = '#374151'
                      ;(e.target as HTMLButtonElement).style.background = 'transparent'
                    }
                  }}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div
                className="hidden md:flex items-center gap-2 text-xs mr-1"
                style={{ color: '#6B7280' }}
              >
                <span className="emergency-dot" />
                <span>24/7 Emergency</span>
              </div>

              {/* Single prominent call button — shown at every breakpoint */}
              <motion.a
                href={`tel:+1${COMPANY.phoneRaw}`}
                className="btn-emergency inline-flex text-sm py-3 px-4 sm:px-5"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                aria-label={`Call ${COMPANY.phone}`}
              >
                <Phone size={15} />
                {COMPANY.phone}
              </motion.a>

              <motion.button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden flex items-center justify-center w-11 h-11 rounded-full flex-shrink-0"
                style={{
                  background: '#F7F9FC',
                  border: '1px solid #E2E8F0',
                  color: '#374151',
                }}
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                <AnimatePresence mode="wait">
                  {mobileOpen ? (
                    <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <X size={18} />
                    </motion.span>
                  ) : (
                    <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <Menu size={18} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 lg:hidden"
              style={{ backgroundColor: 'rgba(15,23,42,0.50)', backdropFilter: 'blur(4px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />

            <motion.div
              className="fixed top-0 right-0 bottom-0 z-50 lg:hidden flex flex-col"
              style={{ width: '300px', maxWidth: '90vw', backgroundColor: '#ffffff', borderLeft: '1px solid #E2E8F0' }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 35 }}
            >
              <div className="flex items-center justify-between p-6" style={{ borderBottom: '1px solid #EEF2F7' }}>
                <div>
                  <div className="font-bold text-base" style={{ color: '#0F172A' }}>Menu</div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="emergency-dot" />
                    <span className="text-xs" style={{ color: '#6B7280' }}>Open 24 hours</span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ background: '#F7F9FC', border: '1px solid #E2E8F0', color: '#6B7280' }}
                >
                  <X size={16} />
                </button>
              </div>

              <nav className="flex-1 p-4 overflow-y-auto">
                {NAV_ITEMS.map((item, i) => (
                  <motion.button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className="flex items-center justify-between w-full px-4 py-3.5 rounded-xl text-left transition-colors"
                    style={{ color: activeSection === item.href ? '#2563EB' : '#374151' }}
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#F7F9FC'
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'
                    }}
                  >
                    <span className="font-medium">{item.label}</span>
                    <ChevronRight size={16} style={{ color: '#CBD5E1' }} />
                  </motion.button>
                ))}
              </nav>

              <div className="p-6 space-y-3" style={{ borderTop: '1px solid #EEF2F7' }}>
                <a href={`tel:+1${COMPANY.phoneRaw}`} className="btn-emergency w-full">
                  <Phone size={16} />
                  Call Now
                </a>
                <button onClick={() => handleNavClick('#contact')} className="btn-ghost w-full">
                  Free Estimate
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
