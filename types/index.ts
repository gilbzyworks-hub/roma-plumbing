// ============================================================
// ROMA PLUMBING — TYPE DEFINITIONS
// ============================================================

export interface Service {
  id: string
  title: string
  description: string
  icon: string
  image?: string
  features: string[]
  emergency?: boolean
}

export interface Review {
  id: string
  name: string
  location: string
  rating: number
  text: string
  date: string
  verified: boolean
  avatar?: string
}

export interface FAQ {
  id: string
  question: string
  answer: string
  category?: string
}

export interface ServiceArea {
  id: string
  name: string
  province: string
  description?: string
  distance?: string
}

export interface ProcessStep {
  step: number
  title: string
  description: string
  icon: string
  duration?: string
}

export interface Stat {
  value: number
  suffix: string
  label: string
  prefix?: string
  description?: string
}

export interface NavItem {
  label: string
  href: string
  description?: string
  children?: NavItem[]
}

export interface TeamMember {
  name: string
  role: string
  bio: string
  image?: string
}

export interface ContactForm {
  name: string
  phone: string
  email: string
  service: string
  address: string
  message: string
  urgency: 'emergency' | 'urgent' | 'standard' | 'flexible'
}

export interface BadgeItem {
  label: string
  icon: string
  description?: string
}
