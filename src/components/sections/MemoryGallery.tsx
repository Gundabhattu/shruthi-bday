'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const memories = [
  { id: 1, image: '/mem-1.jpg', label: 'Squad Goals' },
  { id: 2, image: '/mem-2.jpg', label: 'Beautiful You' },
  { id: 3, image: '/mem-3.jpg', label: 'Best Moments' },
  { id: 4, image: '/mem-4.jpg', label: 'Celebrations' },
  { id: 5, image: '/mem-5.jpg', label: 'Sweet Smiles' },
  { id: 6, image: '/mem-6.jpg', label: 'Inner Child' },
  { id: 7, image: '/mem-7.jpg', label: 'Flower Crowns' },
  { id: 8, image: '/mem-8.jpg', label: 'Partners in Crime' },
  { id: 9, image: '/mem-9.jpg', label: 'Twinning & Winning' },
  { id: 10, image: '/mem-10.jpg', label: 'Laughs & Life' },
  { id: 11, image: '/mem-11.jpg', label: 'Bestie Moments' },
]

export default function MemoryGallery() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % memories.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen py-24 px-4 bg-[#FAF9F6] flex flex-col items-center justify-center overflow-hidden">
      <div className="max-w-6xl w-full text-center mb-16">
        <span className="text-[#DE5D83] uppercase tracking-[0.3em] text-[10px] font-semibold">Flashbacks</span>
        <h2 className="text-5xl md:text-6xl font-serif italic text-[#8B4C56] mt-4">Flashback Memory Reel</h2>
      </div>

      <div className="relative w-full max-w-[320px] md:max-w-4xl aspect-[4/5] md:aspect-[21/9] flex items-center justify-center">
        <div className="absolute inset-0 flex items-center justify-center">
          {memories.map((mem, index) => {
            const position = (index - currentIndex + memories.length) % memories.length
            const isActive = position === 0
            const isPrev = position === memories.length - 1
            const isNext = position === 1

            return (isActive || isPrev || isNext) && (
              <motion.div
                key={mem.id}
                className="absolute w-[260px] md:w-[350px] aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white group"
                initial={false}
                animate={{
                  x: position === 0 ? 0 : position === 1 ? 300 : -300,
                  z: isActive ? 100 : 0,
                  scale: isActive ? 1 : 0.8,
                  opacity: isActive ? 1 : 0.5,
                  rotate: position === 0 ? 0 : position === 1 ? 5 : -5,
                  filter: isActive ? 'blur(0px)' : 'blur(1px)',
                }}
                transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
                style={{ zIndex: isActive ? 30 : 10 }}
              >
                <img src={mem.image} alt={mem.label} className="w-full h-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
                  <p className="text-white font-serif italic text-xl transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    {mem.label}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="flex gap-4 mt-20">
        {memories.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${currentIndex === i ? 'w-10 bg-[#DE5D83]' : 'w-4 bg-[#FFD1DC]'}`}
          />
        ))}
      </div>
    </div>
  )
}

