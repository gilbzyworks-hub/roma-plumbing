'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'motion/react'
import { toast } from 'sonner'
import { Phone, Mail, MapPin, Send, Loader2, CheckCircle, Clock, ArrowRight } from 'lucide-react'
import { COMPANY, SERVICE_TYPES } from '@/constants'
import { fadeUp, staggerChildren, defaultViewport } from '@/lib/animations'
import { LocationMap } from '@/components/shared/LocationMap'

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email').or(z.literal('')),
  service: z.string().min(1, 'Please select a service'),
  address: z.string().min(5, 'Please enter your address'),
  message: z.string().min(10, 'Please provide some detail (min 10 characters)'),
  urgency: z.enum(['emergency', 'urgent', 'standard', 'flexible']),
})

type ContactForm = z.infer<typeof contactSchema>

const URGENCY_OPTIONS = [
  { value: 'emergency', label: '🚨 Emergency — Right Now', activeColor: '#E5493A', activeBg: 'rgba(229,73,58,0.06)', activeBorder: 'rgba(229,73,58,0.35)' },
  { value: 'urgent',    label: '⚡ Urgent — Today',        activeColor: '#1B3A6B', activeBg: '#EFF6FF',           activeBorder: '#BFDBFE' },
  { value: 'standard',  label: '📅 Standard — This Week',  activeColor: '#1B3A6B', activeBg: '#EFF6FF',           activeBorder: '#BFDBFE' },
  { value: 'flexible',  label: '🗓 Flexible — Best Available', activeColor: '#1B3A6B', activeBg: '#EFF6FF',       activeBorder: '#BFDBFE' },
] as const

function inputStyle(hasError: boolean) {
  return {
    width: '100%',
    background: '#F7F9FC',
    border: `1.5px solid ${hasError ? '#E5493A' : '#E2E8F0'}`,
    borderRadius: '10px',
    padding: '14px 16px',
    color: '#0F172A',
    fontSize: '0.875rem',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  }
}

export function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { urgency: 'standard' },
  })

  const urgency = watch('urgency')

  async function onSubmit(data: ContactForm) {
    await new Promise(resolve => setTimeout(resolve, 1500))
    console.log('Form data:', data)
    setSubmitted(true)
    toast.success('Request sent! We\'ll be in touch shortly.')
  }

  return (
    <section
      id="contact"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: '#ffffff' }}
    >
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: '#EEF2F7' }} />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          variants={staggerChildren(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          <motion.div variants={fadeUp} className="flex justify-center mb-4">
            <span className="section-label">Get In Touch</span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="text-headline mb-4"
            style={{ color: '#0F172A' }}
          >
            Let&apos;s talk about<br />
            <span className="text-brand-gradient">your plumbing project</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-lg max-w-xl mx-auto"
            style={{ color: '#6B7280' }}
          >
            Get a free, no-obligation estimate. We typically respond within 2 hours.
            For emergencies, call us directly.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr,1.7fr] gap-10 lg:gap-16">

          {/* Left — contact info */}
          <motion.div
            variants={staggerChildren(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
          >
            {/* Emergency card */}
            <motion.div
              variants={fadeUp}
              className="p-6 rounded-2xl mb-6"
              style={{ border: '1px solid rgba(229,73,58,0.22)', background: 'rgba(229,73,58,0.04)' }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="emergency-dot" />
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#E5493A' }}>
                  24/7 Emergency
                </span>
              </div>
              <a
                href={`tel:+1${COMPANY.phoneRaw}`}
                className="text-2xl font-black block mb-1 transition-colors"
                style={{ color: '#0F172A' }}
                onMouseEnter={(e) => { (e.target as HTMLAnchorElement).style.color = '#E5493A' }}
                onMouseLeave={(e) => { (e.target as HTMLAnchorElement).style.color = '#0F172A' }}
              >
                {COMPANY.phone}
              </a>
              <p className="text-sm" style={{ color: '#6B7280' }}>Call now — a real plumber answers</p>
            </motion.div>

            {/* Contact details */}
            <motion.div variants={fadeUp} className="space-y-2 mb-6">
              {[
                { icon: Phone,  label: 'Phone',  value: COMPANY.phone,        href: `tel:+1${COMPANY.phoneRaw}` },
                { icon: Mail,   label: 'Email',  value: COMPANY.email,        href: `mailto:${COMPANY.email}` },
                { icon: MapPin, label: 'Office', value: COMPANY.address.full, href: COMPANY.address.googleMapsUrl, external: true },
              ].map(({ icon: Icon, label, value, href, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="flex items-start gap-4 group p-4 rounded-xl transition-all"
                  style={{ border: '1px solid transparent' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#F7F9FC'
                    e.currentTarget.style.borderColor = '#E2E8F0'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.borderColor = 'transparent'
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: '#EFF6FF', border: '1px solid #BFDBFE' }}
                  >
                    <Icon size={15} style={{ color: '#2563EB' }} />
                  </div>
                  <div>
                    <div className="text-xs mb-0.5" style={{ color: '#94A3B8' }}>{label}</div>
                    <div className="text-sm font-medium" style={{ color: '#374151' }}>{value}</div>
                  </div>
                </a>
              ))}
            </motion.div>

            {/* Hours */}
            <motion.div
              variants={fadeUp}
              className="p-5 rounded-2xl"
              style={{ background: '#F7F9FC', border: '1px solid #E2E8F0' }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Clock size={14} style={{ color: '#94A3B8' }} />
                <span className="text-sm font-semibold" style={{ color: '#374151' }}>Hours of Operation</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between" style={{ color: '#6B7280' }}>
                  <span>Monday – Friday</span><span>7:00 AM – 6:00 PM</span>
                </div>
                <div className="flex justify-between" style={{ color: '#6B7280' }}>
                  <span>Saturday – Sunday</span><span>8:00 AM – 4:00 PM</span>
                </div>
                <div className="h-px my-2" style={{ background: '#E2E8F0' }} />
                <div className="flex justify-between font-semibold" style={{ color: '#E5493A' }}>
                  <span>Emergency Line</span><span>24 / 7 / 365</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={defaultViewport}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {submitted ? (
              <motion.div
                className="rounded-2xl p-10 text-center flex flex-col items-center justify-center min-h-[500px]"
                style={{ background: '#F7F9FC', border: '1px solid #E2E8F0' }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <CheckCircle size={48} className="mb-5" style={{ color: '#10B981' }} />
                <h3 className="text-2xl font-bold mb-3" style={{ color: '#0F172A' }}>Request Received!</h3>
                <p className="text-sm max-w-xs mx-auto mb-6" style={{ color: '#6B7280' }}>
                  We&apos;ll review your request and get back to you shortly.
                  For urgent matters, call us directly.
                </p>
                <a href={`tel:+1${COMPANY.phoneRaw}`} className="btn-emergency mb-4">
                  <Phone size={16} />
                  {COMPANY.phone}
                </a>
                <button
                  onClick={() => { setSubmitted(false); reset() }}
                  className="text-sm transition-colors"
                  style={{ color: '#94A3B8' }}
                  onMouseEnter={(e) => { (e.target as HTMLButtonElement).style.color = '#6B7280' }}
                  onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.color = '#94A3B8' }}
                >
                  Submit another request
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="rounded-2xl p-7 md:p-9 space-y-5"
                style={{ background: '#F7F9FC', border: '1px solid #E2E8F0' }}
                noValidate
              >
                {/* Urgency */}
                <div>
                  <label
                    className="block text-xs font-bold uppercase tracking-widest mb-3"
                    style={{ color: '#94A3B8' }}
                  >
                    How urgent is this?
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {URGENCY_OPTIONS.map((opt) => (
                      <label key={opt.value} className="cursor-pointer">
                        <input type="radio" value={opt.value} {...register('urgency')} className="sr-only" />
                        <div
                          className="p-3 rounded-xl text-sm font-medium transition-all duration-200 text-center"
                          style={urgency === opt.value ? {
                            border: `1.5px solid ${opt.activeBorder}`,
                            background: opt.activeBg,
                            color: opt.activeColor,
                          } : {
                            border: '1.5px solid #E2E8F0',
                            background: '#ffffff',
                            color: '#6B7280',
                          }}
                        >
                          {opt.label}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Name + Phone */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#94A3B8' }}>
                      Your Name *
                    </label>
                    <input
                      {...register('name')}
                      placeholder="John Smith"
                      style={inputStyle(!!errors.name)}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#2563EB'
                        e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.08)'
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = errors.name ? '#E5493A' : '#E2E8F0'
                        e.target.style.boxShadow = 'none'
                      }}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs" style={{ color: '#E5493A' }}>{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#94A3B8' }}>
                      Phone Number *
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      placeholder="(416) 555-0100"
                      style={inputStyle(!!errors.phone)}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#2563EB'
                        e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.08)'
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = errors.phone ? '#E5493A' : '#E2E8F0'
                        e.target.style.boxShadow = 'none'
                      }}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs" style={{ color: '#E5493A' }}>{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#94A3B8' }}>
                    Email Address
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="john@example.com (optional)"
                    style={inputStyle(!!errors.email)}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#2563EB'
                      e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.08)'
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = errors.email ? '#E5493A' : '#E2E8F0'
                      e.target.style.boxShadow = 'none'
                    }}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs" style={{ color: '#E5493A' }}>{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#94A3B8' }}>
                    Service Needed *
                  </label>
                  <select
                    {...register('service')}
                    style={{ ...inputStyle(!!errors.service), appearance: 'none' }}
                  >
                    <option value="">Select a service…</option>
                    {SERVICE_TYPES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 text-xs" style={{ color: '#E5493A' }}>{errors.service.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#94A3B8' }}>
                    Service Address *
                  </label>
                  <input
                    {...register('address')}
                    placeholder="123 Main St, Vaughan, ON"
                    style={inputStyle(!!errors.address)}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#2563EB'
                      e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.08)'
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = errors.address ? '#E5493A' : '#E2E8F0'
                      e.target.style.boxShadow = 'none'
                    }}
                  />
                  {errors.address && (
                    <p className="mt-1.5 text-xs" style={{ color: '#E5493A' }}>{errors.address.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#94A3B8' }}>
                    Tell Us About the Issue *
                  </label>
                  <textarea
                    {...register('message')}
                    rows={4}
                    placeholder="Describe what's happening — the more detail, the better we can prepare…"
                    style={{ ...inputStyle(!!errors.message), resize: 'none' }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#2563EB'
                      e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.08)'
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = errors.message ? '#E5493A' : '#E2E8F0'
                      e.target.style.boxShadow = 'none'
                    }}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs" style={{ color: '#E5493A' }}>{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary text-base py-4 justify-center"
                  style={{
                    opacity: isSubmitting ? 0.65 : 1,
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  }}
                >
                  {isSubmitting ? (
                    <><Loader2 size={18} className="animate-spin" />Sending…</>
                  ) : (
                    <><Send size={16} />Send Request — Free Estimate</>
                  )}
                </button>

                <p className="text-xs text-center" style={{ color: '#94A3B8' }}>
                  No spam. No hidden charges. We respond within 2 hours.
                </p>
              </form>
            )}
          </motion.div>
        </div>

        {/* Map */}
        <motion.div
          className="mt-12 relative rounded-2xl overflow-hidden"
          style={{ border: '1px solid #E2E8F0', boxShadow: '0 16px 48px rgba(15,23,42,0.06)' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={defaultViewport}
          transition={{ duration: 0.6 }}
        >
          <LocationMap address={COMPANY.address.full} />
          {/* Floating office card */}
          <div
            className="absolute top-5 left-5 right-5 sm:right-auto sm:max-w-xs rounded-xl p-5"
            style={{ background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(8px)', border: '1px solid #E2E8F0', boxShadow: '0 8px 28px rgba(15,23,42,0.12)' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <MapPin size={15} style={{ color: '#2563EB' }} />
              <span className="text-sm font-bold" style={{ color: '#0F172A' }}>Our Office</span>
            </div>
            <p className="text-sm mb-1" style={{ color: '#374151' }}>{COMPANY.address.street}</p>
            <p className="text-sm mb-4" style={{ color: '#6B7280' }}>
              {COMPANY.address.city}, {COMPANY.address.province} {COMPANY.address.postal}
            </p>
            <a
              href={COMPANY.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full text-sm py-2.5"
            >
              Get Directions
              <ArrowRight size={14} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
