import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Starknet Bunker 2026',
  description: "It's December 31, 2026. Can you unlock the Starknet bunker?",
}

export default function GameLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        background: '#0A0E13',
        overflowY: 'auto',
        color: '#E5E9F0',
      }}
    >
      {children}
    </div>
  )
}
