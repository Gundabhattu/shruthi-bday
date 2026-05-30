'use client'
import { motion, useInView } from 'framer-motion'
import { useRef, useEffect } from 'react'

export default function Hero() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { amount: 0.5 })

  useEffect(() => {
    if (isInView) {
      window.dispatchEvent(new CustomEvent('stop-birthday-song'))
    }
  }, [isInView])

  useEffect(() => {
    const stopAudio = () => {
      audioRef.current?.pause()
    }
    window.addEventListener('stop-mental-manadhil', stopAudio)
    return () => window.removeEventListener('stop-mental-manadhil', stopAudio)
  }, [])

  const handleStart = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio playback failed:", e))
    }
  }

  return (
    <div ref={containerRef} className="min-h-screen flex items-center justify-center bg-mesh-gradient relative overflow-hidden" id="hero">
      <audio ref={audioRef} src="/audio/mental-manadhil.mp3" loop />
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <div className="flex flex-col items-center gap-4">
            <span className="font-serif italic text-xl md:text-2xl text-[#B76E79] flex flex-col md:flex-row items-center justify-center gap-x-3">
              Celebrating your
              <span className="relative inline-block px-8 py-2 md:py-3 my-2 md:my-0">
                <span className="relative z-10 text-[#DE5D83] font-bold text-3xl md:text-5xl">22nd</span>
                <motion.div 
                  className="absolute inset-x-0 bottom-2 md:bottom-3 h-3 md:h-5 bg-[#FFD1DC]/60 -rotate-1 rounded-full -z-0"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                />
              </span>
              Year of Magic
            </span>
          </div>
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-[12rem] font-serif italic text-[#8B4C56] leading-[1.1] md:leading-none mb-8 tracking-tighter"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          Shruthi
        </motion.h1>

        <motion.p 
          className="text-xl md:text-2xl text-[#8B4C56]/70 max-w-2xl mx-auto font-light leading-relaxed mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          "A soul as beautiful as a sunset, a heart as warm as summer, and a spirit as bright as the stars."
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="relative inline-block"
        >
          {/* Enhanced Animated Pulsing Glow */}
          <motion.div
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -inset-2 bg-gradient-to-r from-[#FFD1DC] via-[#DE5D83] to-[#FFD1DC] rounded-full blur-xl opacity-60"
          />
          
          <motion.a 
            href="#journey" 
            onClick={handleStart}
            animate={{
              y: [0, -4, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            whileHover={{ 
              scale: 1.08, 
              backgroundColor: "#FFF",
              boxShadow: "0 0 25px rgba(222,93,131,0.4)" 
            }}
            whileTap={{ scale: 0.95 }}
            className="btn-luxury relative z-10 inline-block px-12 py-4 text-xl font-bold tracking-widest border-2 border-white/50"
          >
            Step into your world ✨
          </motion.a>
        </motion.div>
      </div>

      {/* Aesthetic Floating Background Elements */}
      <motion.div 
        className="absolute top-20 left-[10%] text-6xl opacity-20"
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        🌸
      </motion.div>
      <motion.div 
        className="absolute bottom-40 right-[15%] text-5xl opacity-20"
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        ✨
      </motion.div>
    </div>
  )
}
