'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import confetti from 'canvas-confetti'

export default function FinalSurprise() {
  const [isMagicCalled, setIsMagicCalled] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && audioRef.current) {
        audioRef.current.pause()
      } else if (!document.hidden && audioRef.current && isMagicCalled) {
        audioRef.current.play().catch(() => {})
      }
    }

    const stopBirthday = () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
      }
      setIsMagicCalled(false) // Reset state so button reappears if they scroll back
    }

    window.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('stop-birthday-song', stopBirthday)
    
    return () => {
      window.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('stop-birthday-song', stopBirthday)
    }
  }, [isMagicCalled])

  const handleMagic = () => {
    setIsMagicCalled(true)
    
    // Stop Mental Manadhil
    window.dispatchEvent(new CustomEvent('stop-mental-manadhil'))
    
    // Play Happy Birthday Song
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.error("Audio playback failed:", err))
    }
    
    // Pinterest-style intensive confetti
    const duration = 15 * 1000 // tripled duration
    const animationEnd = Date.now() + duration
    
    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min

    // Fire side cannons
    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 100 * (timeLeft / duration) // doubled count
      
      // Star/Heart/Normal Mix
      const scalar = 2;
      const heart = confetti.shapeFromPath({ path: 'M167 430.701l-12.635-10.579c-44.735-37.441-74.165-62.115-74.165-92.821 0-25.041 19.66-44.701 44.701-44.701 14.145 0 27.72 6.58 36.434 16.969 8.714-10.389 22.289-16.969 36.434-16.969 25.041 0 44.701 19.66 44.701 44.701 0 30.706-29.43 55.38-74.165 92.836l-12.635 10.574z' });
      
      confetti({ 
        particleCount: Math.floor(particleCount / 2),
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FFD1DC', '#DE5D83', '#FFF9F9', '#FFDAB9'],
        shapes: ['circle', heart]
      })
      confetti({ 
        particleCount: Math.floor(particleCount / 2),
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FFD1DC', '#DE5D83', '#FFF9F9', '#FFDAB9'],
        shapes: ['circle', heart]
      })

      // Random pops in the middle
      if (timeLeft % 1000 < 250) {
        confetti({
          particleCount: 20,
          origin: { x: randomInRange(0.3, 0.7), y: randomInRange(0.3, 0.6) },
          colors: ['#F8C8DC', '#B76E79'],
          shapes: ['star']
        })
      }
    }, 250)

    // Giant burst at the start
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFD1DC', '#DE5D83', '#FFF9F9'],
      shapes: ['circle', 'square']
    });
  }

  return (
    <div className="min-h-screen py-24 px-8 flex flex-col items-center justify-center relative overflow-hidden backdrop-blur-[2px]">
      <audio ref={audioRef} src="/audio/happy-birthday.mp3" loop />
      <AnimatePresence>
        {!isMagicCalled ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-6xl font-serif italic text-[#8B4C56] mb-12">One last thing...</h2>
            
            <motion.button
              onClick={handleMagic}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-48 h-48 rounded-full bg-gradient-to-br from-[#FFD1DC] to-[#DE5D83] text-white font-serif italic text-2xl shadow-[0_0_40px_rgba(255,209,220,0.6)] hover:shadow-[0_0_60px_rgba(222,93,131,0.8)] transition-shadow relative group"
            >
              <div className="absolute inset-0 rounded-full animate-ping bg-[#FFD1DC] opacity-20 group-hover:opacity-40" />
              The Magic Button
            </motion.button>
            <p className="mt-8 text-[#8B4C56]/40 uppercase tracking-[0.3em] text-xs">Press for a surprise</p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              x: [0, -2, 2, -2, 2, 0],
            }}
            transition={{ 
              x: { duration: 0.4, repeat: 1 },
              opacity: { duration: 0.5 }
            }}
            className="text-center z-20"
          >
            <motion.div 
              className="screen-glow absolute inset-0 bg-[#FFD1DC]/10 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
            
            <h3 className="text-6xl md:text-8xl font-serif italic text-[#8B4C56] mb-8">Happy Birthday, Shruthi! 🎂</h3>
            <p className="text-2xl text-[#8B4C56]/70 font-light mb-12 italic">The world is infinitely better with you in it.</p>
            
            <div className="flex justify-center gap-4">
              {['🌸', '✨', '💖', '🎂', '🥂'].map((emoji, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="text-4xl"
                >
                  {emoji}
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMagicCalled && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-10 right-10 z-30"
          >
            <p className="font-serif italic text-[#8B4C56]/60 text-sm md:text-base">
              Created with love by Vishwahitha.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Background scaling circles for luxury feel */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square bg-[#FFD1DC]/5 rounded-full -z-10"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
    </div>
  )
}
