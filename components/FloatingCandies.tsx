'use client'

import { useMemo } from 'react'

const CANDY_IMAGES = [
  '/images/candy-heart.webp',
  '/images/candy-watermelon.webp',
  '/images/candy-banana.webp',
  '/images/candy-grape.webp',
  '/images/candy-green.webp',
  '/images/candy-square.webp',
  '/images/candy-lollipop.webp',
]

interface Particle {
  id: number
  src: string
  left: number
  size: number
  duration: number
  delay: number
  opacity: number
}

export default function FloatingCandies() {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      id: i,
      src: CANDY_IMAGES[i % CANDY_IMAGES.length],
      left: (i * 12 + 5) % 95,
      size: 32 + (i % 3) * 8,
      duration: 18 + (i % 5) * 4,
      delay: -(i * 3.2),
      opacity: 0.18 + (i % 2) * 0.08,
    }))
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {particles.map((p) => (
        <img
          key={p.id}
          src={p.src}
          alt=""
          className="candy-particle select-none"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  )
}
