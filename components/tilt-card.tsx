'use client'

import React, { useState, useRef, MouseEvent } from 'react'

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function TiltCard({ children, className = '', ...props }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState<React.CSSProperties>({})
  const [spotlightStyle, setSpotlightStyle] = useState<React.CSSProperties>({
    opacity: 0,
  })

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    
    // Position of cursor relative to card center
    const x = e.clientX - rect.left - width / 2
    const y = e.clientY - rect.top - height / 2

    // Max tilt angles (degrees)
    const maxTilt = 8
    const rotateX = -(y / (height / 2)) * maxTilt
    const rotateY = (x / (width / 2)) * maxTilt

    // Cursor position in percentage for spotlight overlay
    const spotlightX = ((e.clientX - rect.left) / width) * 100
    const spotlightY = ((e.clientY - rect.top) / height) * 100

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`,
      transition: 'transform 0.1s ease',
    })

    setSpotlightStyle({
      opacity: 0.15,
      background: `radial-gradient(circle 120px at ${spotlightX}% ${spotlightY}%, oklch(var(--primary) / 0.4), transparent)`,
    })
  }

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.5s ease',
    })
    setSpotlightStyle({
      opacity: 0,
      transition: 'opacity 0.5s ease',
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
      className={`glass-card rounded-3xl relative overflow-hidden transition-all duration-300 ${className}`}
      {...props}
    >
      {/* Spotlight highlight layer */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-screen"
        style={spotlightStyle}
      />
      <div style={{ transform: 'translateZ(10px)' }} className="h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  )
}
