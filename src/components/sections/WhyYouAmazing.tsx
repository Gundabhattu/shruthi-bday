'use client'
import { motion } from 'framer-motion'

const reasons = [
  "Your kindness is infectious.",
  "You make everyone feel special.",
  "That laugh that lights up a room.",
  "Your incredible strength and resilience.",
  "The way you care for people.",
  "Your sense of humor is unmatched.",
  "You're beautiful inside and out.",
  "Your ambition and drive inspire me."
]

export default function WhyYouAmazing() {
  return (
    <div className="min-h-screen py-24 px-8 bg-mesh-gradient flex items-center justify-center">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
        {/* Left: Text */}
        <div className="lg:col-span-1">
          <h2 className="text-6xl font-serif italic text-[#8B4C56] leading-tight mb-8">
            Why you're <br/> simply <span className="text-[#DE5D83]">amazing.</span>
          </h2>
          <p className="text-[#8B4C56]/70 text-lg font-light leading-relaxed mb-8">
            There aren't enough words to describe the magic you bring into this world. But here's a small glimpse of why you are so loved.
          </p>

          {/* New Image Holder */}
          <motion.div 
            className="w-full max-w-[320px] aspect-[4/5] bg-white/50 backdrop-blur-sm rounded-[3rem] border-2 border-dashed border-[#FFD1DC] flex flex-col items-center justify-center p-6 relative overflow-hidden group shadow-xl mx-auto lg:ml-0"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <img src="/amazing-photo.jpg" className="absolute inset-0 w-full h-full object-cover" alt="Amazing" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            <p className="absolute bottom-4 left-0 right-0 text-white font-serif italic text-sm text-center z-10">Simply Glistening ✨</p>
          </motion.div>
        </div>
        
        {/* Right: Reasons Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 gap-4">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              className="pinterest-card p-4 flex items-center gap-4"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="w-2 h-2 rounded-full bg-[#FFD1DC]" />
              <p className="text-[#8B4C56] font-medium">{reason}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
