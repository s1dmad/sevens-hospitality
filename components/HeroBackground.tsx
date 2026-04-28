'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'

export default function HeroBackground() {
  const ref = useRef<HTMLDivElement>(null)
  const [hasFinePointer, setHasFinePointer] = useState(false)

  const mx = useMotionValue(50)
  const my = useMotionValue(50)
  const sx = useSpring(mx, { stiffness: 40, damping: 18, mass: 1 })
  const sy = useSpring(my, { stiffness: 40, damping: 18, mass: 1 })

  // Each blob translates with the cursor at a different magnitude/direction for depth.
  const aX = useTransform(sx, (v) => (v - 50) * 1.4)
  const aY = useTransform(sy, (v) => (v - 50) * 1.4)
  const bX = useTransform(sx, (v) => (50 - v) * 1.0)
  const bY = useTransform(sy, (v) => (50 - v) * 1.0)
  const cX = useTransform(sx, (v) => (v - 50) * 0.7)
  const cY = useTransform(sy, (v) => (50 - v) * 0.7)

  const spotlight = useMotionTemplate`radial-gradient(40vmax circle at ${sx}% ${sy}%, rgba(255, 255, 255, 0.14), transparent 65%)`

  useEffect(() => {
    setHasFinePointer(window.matchMedia('(pointer: fine)').matches)
  }, [])

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasFinePointer) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mx.set(((e.clientX - rect.left) / rect.width) * 100)
    my.set(((e.clientY - rect.top) / rect.height) * 100)
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      aria-hidden
      className="absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0" style={{ backgroundColor: 'var(--color-bg)' }} />

      <motion.div
        className="absolute"
        style={{
          x: aX,
          y: aY,
          width: '75vmax',
          height: '75vmax',
          top: '-15%',
          left: '-10%',
        }}
      >
        <div
          className="hero-blob-a w-full h-full"
          style={{
            background: 'radial-gradient(circle, var(--color-accent-2) 0%, transparent 70%)',
            filter: 'blur(40px)',
            opacity: 0.9,
          }}
        />
      </motion.div>

      <motion.div
        className="absolute"
        style={{
          x: bX,
          y: bY,
          width: '70vmax',
          height: '70vmax',
          top: '20%',
          right: '-15%',
        }}
      >
        <div
          className="hero-blob-b w-full h-full"
          style={{
            background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)',
            filter: 'blur(40px)',
            opacity: 0.85,
          }}
        />
      </motion.div>

      <motion.div
        className="absolute"
        style={{
          x: cX,
          y: cY,
          width: '65vmax',
          height: '65vmax',
          bottom: '-20%',
          left: '20%',
        }}
      >
        <div
          className="hero-blob-c w-full h-full"
          style={{
            background: 'radial-gradient(circle, var(--color-accent-2) 0%, transparent 65%)',
            filter: 'blur(50px)',
            opacity: 0.75,
          }}
        />
      </motion.div>

      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight }}
      />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.15] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />

      <div className="pointer-events-none absolute inset-0 bg-black/30" />
    </div>
  )
}
