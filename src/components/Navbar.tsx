'use client'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 backdrop-blur-sm flex justify-between items-center px-4 md:px-12 py-4 md:py-6 ${scrolled ? 'bg-white/80 shadow-sm' : 'bg-transparent'}`}
    >
      <div className="font-serif italic text-xl md:text-2xl text-[#8B4C56] tracking-tighter">Shruthi.</div>
      
      <div className="flex gap-4 md:gap-8 items-center">
        {['Journey', 'Why', 'Lane', 'Surprise'].map((item) => (
          <a
            key={item}
            href={`#${item === 'Lane' ? 'memory-lane' : item.toLowerCase()}`}
            className="text-[#8B4C56]/60 text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.3em] font-medium hover:text-[#DE5D83] transition-colors"
          >
            {item}
          </a>
        ))}
      </div>
    </motion.nav>
  )
}
