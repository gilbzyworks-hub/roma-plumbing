'use client'

import { Toaster } from 'sonner'

/**
 * App-wide client providers. The site is light-themed and single-theme,
 * so this only mounts the toast portal (styled to match the design system).
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#ffffff',
            border: '1px solid #E2E8F0',
            color: '#0F172A',
            boxShadow: '0 10px 28px rgba(15, 23, 42, 0.10)',
          },
        }}
      />
    </>
  )
}
