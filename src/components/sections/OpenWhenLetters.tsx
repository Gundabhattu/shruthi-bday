'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'

const letters = [
  { trigger: 'Sad', content: 'Remember that you are light. You are loved beyond measure. Everything will be okay.' },
  { trigger: 'Happy', content: 'Keep that smile! It’s the most beautiful thing about you. Let’s celebrate!' },
  { trigger: 'Missing Me', content: 'Close your eyes. I’m right there with you in every memory, in every laugh.' },
  { trigger: 'Stressed', content: 'Breathe. You’ve handled everything life has thrown at you. You are a warrior.' },
]

export default function OpenWhenLetters() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <div className="min-h-screen py-24 px-6 md:px-8 bg-mesh-gradient flex flex-col items-center justify-center" id="letters">
      <h2 className="text-4xl md:text-5xl font-serif italic text-[#8B4C56] mb-12 md:mb-16 text-center">Open when you feel...</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl w-full">
        {letters.map((letter, index) => (
          <motion.div
            key={index}
            className={`pinterest-card p-6 md:p-8 aspect-square flex flex-col items-center justify-center cursor-pointer transition-all ${selected === index ? 'bg-white scale-102 md:scale-105 shadow-xl' : 'bg-white/40 shadow-sm'}`}
            whileHover={{ y: -8 }}
            onClick={() => setSelected(selected === index ? null : index)}
          >
            <span className="text-3xl md:text-4xl mb-3 md:mb-4">✉️</span>
            <span className="font-serif italic text-base md:text-lg text-[#8B4C56]">{letter.trigger}</span>
            
            {selected === index && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-4 text-center text-xs md:text-sm text-[#8B4C56]/80 font-light italic leading-relaxed"
              >
                {letter.content}
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
