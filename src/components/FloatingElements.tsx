'use client'
import { motion } from 'framer-motion'

export default function FloatingElements() {
  const elements = [
    { emoji: '✨', top: '15%', left: '5%', delay: 0 },
    { emoji: '🌸', top: '45%', left: '92%', delay: 1 },
    { emoji: '☁️', top: '75%', left: '8%', delay: 2 },
    { emoji: '🕊️', top: '25%', left: '85%', delay: 1.5 },
    { emoji: '🥂', top: '85%', left: '90%', delay: 3 },
    { emoji: '🎀', top: '10%', left: '40%', delay: 2.5 },
    { emoji: '🦋', top: '60%', left: '15%', delay: 0.5 },
    { emoji: '🌿', top: '30%', left: '25%', delay: 4 },
    { emoji: '🌷', top: '70%', left: '80%', delay: 5 },
    { emoji: '🩰', top: '90%', left: '30%', delay: 1 },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((el, i) => (
        <div key={i} className="absolute text-2xl" style={{ top: el.top, left: el.left }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              y: [0, -60, 0],
              rotate: [0, 45, 0],
              opacity: [0.05, 0.15, 0.05],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 10 + i,
              repeat: Infinity,
              delay: el.delay,
              ease: "easeInOut"
            } as any}
          >
            {el.emoji}
          </motion.div>
        </div>
      ))}
    </div>
  )
}
