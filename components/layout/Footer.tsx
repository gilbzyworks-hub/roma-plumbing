'use client'

import { motion } from 'motion/react'
import { Phone, MapPin, Clock, Mail, Shield, Star, ChevronRight } from 'lucide-react'
import { COMPANY, SERVICES } from '@/constants'
import { fadeUp, staggerChildren, defaultViewport } from '@/lib/animations'

const QUICK_LINKS = [
  { label: 'Emergency Plumbing', href: '#emergency' },
  { label: 'Drain Cleaning', href: '#services' },
  { label: 'Water Heater', href: '#services' },
  { label: 'Bathroom Renovations', href: '#services' },
  { label: 'Commercial Plumbing', href: '#services' },
  { label: 'Service Areas', href: '#service-areas' },
  { label: 'Get a Free Quote', href: '#contact' },
  { label: 'FAQs', href: '#faqs' },
]

export function Footer() {
  return (
    <footer
      className="relative overflow-hidden pb-[calc(92px+env(safe-area-inset-bottom))] sm:pb-0"
      style={{ backgroundColor: '#04101F', borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Emergency Banner */}
      <div style={{ borderBottom: '1px solid rgba(229,73,58,0.14)', background: 'rgba(229,73,58,0.05)' }}>
        <div className="container py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="emergency-dot" />
              <span className="font-semibold text-sm text-white">
                24/7 Emergency Plumbing — We Answer Every Call
              </span>
            </div>
            <a href={`tel:+1${COMPANY.phoneRaw}`} className="btn-emergency text-sm py-2.5 px-5">
              <Phone size={14} />
              {COMPANY.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="container py-16 md:py-20">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
          variants={staggerChildren(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          {/* Brand */}
          <motion.div variants={fadeUp} className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="relative w-10 h-10 rounded-lg flex items-center justify-center font-black text-white"
                style={{ background: 'linear-gradient(135deg, #2563EB 0%, #1B3A6B 100%)' }}
              >
                R
              </div>
              <div>
                <div className="text-white font-bold text-base tracking-tight leading-none">ROMA</div>
                <div
                  className="text-[10px] tracking-widest uppercase leading-none mt-0.5"
                  style={{ color: 'rgba(255,255,255,0.35)' }}
                >
                  Plumbing Limited
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Family-owned plumbing excellence serving the Greater Toronto Area since {COMPANY.founded}.
              Licensed, insured, and available around the clock.
            </p>
            <div className="space-y-2">
              {[
                { icon: Shield, text: 'Licensed & Insured in Ontario' },
                { icon: Star,   text: `Google Rated ${COMPANY.rating}/5 Stars`, highlight: true },
                { icon: Clock,  text: `${COMPANY.yearsInBusiness}+ Years Serving the GTA` },
              ].map(({ icon: Icon, text, highlight }) => (
                <div key={text} className="flex items-center gap-2">
                  <Icon
                    size={13}
                    style={{ color: highlight ? '#F59E0B' : 'rgba(255,255,255,0.30)', flexShrink: 0 }}
                  />
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeUp}>
            <h3
              className="font-bold text-xs tracking-wider uppercase mb-5"
              style={{ color: 'rgba(255,255,255,0.35)' }}
            >
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="flex items-center gap-2 text-sm transition-colors"
                    style={{ color: 'rgba(255,255,255,0.45)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#60A5FA' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.45)' }}
                  >
                    <ChevronRight size={12} style={{ color: 'rgba(255,255,255,0.18)' }} />
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeUp}>
            <h3
              className="font-bold text-xs tracking-wider uppercase mb-5"
              style={{ color: 'rgba(255,255,255,0.35)' }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="flex items-center gap-2 text-sm transition-colors"
                    style={{ color: 'rgba(255,255,255,0.45)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#60A5FA' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.45)' }}
                  >
                    <ChevronRight size={12} style={{ color: 'rgba(255,255,255,0.18)' }} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeUp}>
            <h3
              className="font-bold text-xs tracking-wider uppercase mb-5"
              style={{ color: 'rgba(255,255,255,0.35)' }}
            >
              Contact
            </h3>
            <ul className="space-y-4 mb-6">
              <li>
                <a href={`tel:+1${COMPANY.phoneRaw}`} className="flex items-start gap-3 group">
                  <Phone size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'rgba(255,255,255,0.35)' }} />
                  <div>
                    <div
                      className="text-sm font-medium text-white transition-colors"
                      onMouseEnter={(e) => { (e.target as HTMLElement).style.color = '#60A5FA' }}
                      onMouseLeave={(e) => { (e.target as HTMLElement).style.color = '#ffffff' }}
                    >
                      {COMPANY.phone}
                    </div>
                    <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.25)' }}>24/7 Emergency Line</div>
                  </div>
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="flex items-start gap-3">
                  <Mail size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'rgba(255,255,255,0.35)' }} />
                  <span className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>{COMPANY.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3"
                >
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'rgba(255,255,255,0.35)' }} />
                  <div style={{ color: 'rgba(255,255,255,0.45)' }}>
                    <div className="text-sm">{COMPANY.address.street}</div>
                    <div className="text-sm">{COMPANY.address.city}, {COMPANY.address.province} {COMPANY.address.postal}</div>
                  </div>
                </a>
              </li>
            </ul>

            <div
              className="p-4 rounded-xl"
              style={{ border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.03)' }}
            >
              <div
                className="text-xs font-bold uppercase tracking-wider mb-3"
                style={{ color: 'rgba(255,255,255,0.25)' }}
              >
                Hours
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between" style={{ color: 'rgba(255,255,255,0.40)' }}>
                  <span>Mon – Fri</span><span>7:00 AM – 6:00 PM</span>
                </div>
                <div className="flex justify-between" style={{ color: 'rgba(255,255,255,0.40)' }}>
                  <span>Sat – Sun</span><span>8:00 AM – 4:00 PM</span>
                </div>
                <div className="h-px my-2" style={{ background: 'rgba(255,255,255,0.06)' }} />
                <div className="flex justify-between font-semibold" style={{ color: '#F87171' }}>
                  <span>Emergency</span><span>24 / 7 / 365</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container py-5">
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
            style={{ color: 'rgba(255,255,255,0.22)' }}
          >
            <span>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <span>Serving Greater Toronto Area since {COMPANY.founded}</span>
              <span className="hidden sm:block">·</span>
              <span className="hidden sm:block">Built with pride in Canada 🇨🇦</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
