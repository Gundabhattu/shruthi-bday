'use client'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const togethernessMemories = [
  { id: 1, image: '/together-1.jpg', label: 'Soul' },
  { id: 2, image: '/together-2.jpg', label: 'Heart' },
  { id: 3, image: '/together-3.jpg', label: 'Spirit' },
  { id: 4, image: '/together-4.jpg', label: 'Grace' },
  { id: 5, image: '/together-5.jpg', label: 'Kindred' },
  { id: 6, image: '/together-6.jpg', label: 'Spark' },
  { id: 7, image: '/together-7.jpg', label: 'Joy' },
  { id: 8, image: '/together-8.jpg', label: 'Dream' },
  { id: 9, image: '/together-9.jpg', label: 'Magic' },
]

const Butterfly = ({ delay, customX, customY, size }: { delay: number, customX: string, customY: string, size: string }) => {
  const butterflies = ['🦋', '✨', '💖', '🌸', '🕊️', '🧚‍♀️', '✨']
  const randomIcon = butterflies[Math.floor(Math.random() * butterflies.length)]
  
  return (
    <motion.div
      className="absolute pointer-events-none z-10"
      style={{ left: customX, top: customY, fontSize: size }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        x: [0, 60, -30, 0],
        y: [0, -120, -60, 0],
        opacity: [0, 0.6, 0.6, 0],
        scale: [0.5, 1.3, 0.7, 0.5],
        rotate: [0, 45, -45, 0]
      }}
      transition={{
        duration: 8 + Math.random() * 7,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut"
      }}
    >
      {randomIcon}
    </motion.div>
  )
}

export default function ButterfliesTogether() {
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])

  // Create an array of 60 butterflies with random positions
  const butterflyConfigs = Array.from({ length: 60 }).map((_, i) => ({
    id: i,
    delay: Math.random() * 10,
    x: `${Math.random() * 100}%`,
    y: `${Math.random() * 100}%`,
    size: `${Math.random() * (2.2 - 0.8) + 0.8}rem`
  }))

  return (
    <div className="min-h-screen py-24 px-6 bg-[#FFF9F9] relative overflow-hidden">
      {/* Animated Butterflies Background */}
      {mounted && butterflyConfigs.map(config => (
        <Butterfly 
          key={config.id} 
          delay={config.delay} 
          customX={config.x} 
          customY={config.y} 
          size={config.size}
        />
      ))}

      <div className="max-w-6xl mx-auto relative z-20">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[#DE5D83] uppercase tracking-[0.4em] text-[10px] font-bold"
          >
            Fluttering Memories
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-serif italic text-[#8B4C56] mt-4"
          >
            Whispers of Us
          </motion.h2>
          <p className="text-[#8B4C56]/60 mt-4 font-serif italic text-lg opacity-70">Small moments, infinite magic.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-12 max-w-4xl mx-auto">
          {togethernessMemories.map((mem, index) => (
            <motion.div
              key={mem.id}
              initial={{ opacity: 0, y: 50, rotate: index % 2 === 0 ? -10 : 10 }}
              whileInView={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -5 : 5 }}
              whileHover={{ scale: 1.1, rotate: 0, zIndex: 50 }}
              viewport={{ once: true }}
              transition={{ 
                type: "spring",
                stiffness: 100,
                delay: index * 0.1 
              }}
              className="relative"
            >
              {/* Special Floating Holder */}
              <div className="w-40 h-52 md:w-56 md:h-72 bg-white p-3 shadow-xl rounded-sm border border-[#FFD1DC]/30 relative group overflow-hidden cursor-pointer">
                <div className="w-full h-full bg-[#FFF5F7] rounded-sm flex items-center justify-center relative overflow-hidden">
                   <img 
                    src={mem.image} 
                    alt={mem.label}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                   <div className="absolute bottom-2 left-0 right-0 text-center">
                    <p className="font-serif italic text-white text-lg drop-shadow-md">{mem.label}</p>
                  </div>
                   <div className="absolute inset-0 border-2 border-dashed border-white/40 m-2 pointer-events-none" />
                </div>
                
                {/* Micro Butterflies on edges */}
                <span className="absolute -top-2 -right-2 text-sm opacity-0 group-hover:opacity-100 transition-opacity">🦋</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-24 text-center"
        >
          <div className="inline-block relative">
            <span className="text-4xl text-[#DE5D83] absolute -left-12 -top-4 opacity-50">🦋</span>
            <p className="font-serif italic text-[#B76E79] text-xl px-4">
              "True friendship is like a butterfly, it finds its way to the sweetest flowers."
            </p>
            <span className="text-4xl text-[#DE5D83] absolute -right-12 -bottom-4 opacity-50">🦋</span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
