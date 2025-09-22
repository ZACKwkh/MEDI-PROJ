import React from 'react'
import { motion } from 'framer-motion'

const FloatingWoman = ({ className = "", size = 200 }) => {
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      animate={{
        y: [0, -20, 0],
        x: [0, 10, -5, 0],
        rotate: [0, 2, -1, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full drop-shadow-lg"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background circle/aura */}
        <motion.circle
          cx="100"
          cy="100"
          r="90"
          fill="url(#auraGradient)"
          opacity="0.3"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Woman sitting in meditation */}
        <g transform="translate(100, 100)">
          {/* Body */}
          <ellipse cx="0" cy="10" rx="25" ry="35" fill="#8dd1ac" opacity="0.9"/>
          
          {/* Arms in meditation pose */}
          <ellipse cx="-20" cy="5" rx="8" ry="20" fill="#8dd1ac" opacity="0.9" transform="rotate(-20)"/>
          <ellipse cx="20" cy="5" rx="8" ry="20" fill="#8dd1ac" opacity="0.9" transform="rotate(20)"/>
          
          {/* Legs in lotus position */}
          <ellipse cx="-15" cy="35" rx="12" ry="8" fill="#5bb884" opacity="0.9"/>
          <ellipse cx="15" cy="35" rx="12" ry="8" fill="#5bb884" opacity="0.9"/>
          
          {/* Head */}
          <circle cx="0" cy="-25" r="15" fill="#f4a261" opacity="0.9"/>
          
          {/* Hair */}
          <path d="M -12 -35 Q 0 -42 12 -35 Q 15 -30 12 -25 Q 0 -30 -12 -25 Q -15 -30 -12 -35" fill="#2a2a2a" opacity="0.8"/>
          
          {/* Meditation pose hands */}
          <circle cx="0" cy="15" r="5" fill="#f4a261" opacity="0.9"/>
          
          {/* Peaceful expression */}
          <circle cx="-4" cy="-27" r="1" fill="#2a2a2a" opacity="0.6"/>
          <circle cx="4" cy="-27" r="1" fill="#2a2a2a" opacity="0.6"/>
          <path d="M -3 -22 Q 0 -20 3 -22" stroke="#2a2a2a" strokeWidth="0.5" fill="none" opacity="0.6"/>
        </g>
        
        {/* Floating particles around */}
        <motion.g
          animate={{
            rotate: 360
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <circle cx="50" cy="50" r="2" fill="#369d65" opacity="0.6">
            <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite"/>
          </circle>
          <circle cx="150" cy="60" r="1.5" fill="#0ea5e9" opacity="0.5">
            <animate attributeName="opacity" values="0.2;0.7;0.2" dur="4s" repeatCount="indefinite"/>
          </circle>
          <circle cx="160" cy="140" r="2.5" fill="#369d65" opacity="0.4">
            <animate attributeName="opacity" values="0.4;0.9;0.4" dur="2.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="40" cy="150" r="1.8" fill="#0ea5e9" opacity="0.6">
            <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3.5s" repeatCount="indefinite"/>
          </circle>
        </motion.g>
        
        {/* Gradient definitions */}
        <defs>
          <radialGradient id="auraGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#369d65" stopOpacity="0.3"/>
            <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.2"/>
            <stop offset="100%" stopColor="#8dd1ac" stopOpacity="0.1"/>
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  )
}

// Variant for different positions and sizes
export const FloatingWomanLarge = ({ className = "" }) => (
  <FloatingWoman className={className} size={250} />
)

export const FloatingWomanSmall = ({ className = "" }) => (
  <FloatingWoman className={className} size={150} />
)

export default FloatingWoman
