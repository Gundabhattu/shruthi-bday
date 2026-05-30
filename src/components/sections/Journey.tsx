'use client'
import { motion } from 'framer-motion'

const milestones = [
  { 
    year: '2004', 
    event: 'The world got a little brighter.', 
    icon: '👶',
    image: '/shruthi-2020.jpg',
    rotation: '-2deg',
    color: 'bg-[#FFD1DC]'
  },
  { 
    year: '2010', 
    event: 'Spreading joy everywhere you went.', 
    icon: '🎨',
    image: '/shruthi-2010.jpg',
    rotation: '3deg',
    color: 'bg-[#E6E6FA]'
  },
  { 
    year: '2016', 
    event: 'Growing into a beautiful soul.', 
    icon: '📚',
    image: '/shruthi-2016.jpg',
    rotation: '-3deg',
    color: 'bg-[#FFF9F9]'
  },
  { 
    year: '2020', 
    event: 'Navigating life with grace.', 
    icon: '🦋',
    image: '/shruthi-2004.jpg',
    rotation: '2deg',
    color: 'bg-[#FDFCF0]'
  },
  { 
    year: '2026', 
    event: 'The most amazing you yet.', 
    icon: '👑',
    image: '/shruthi-2026.jpg',
    rotation: '-1deg',
    color: 'bg-[#FFD1DC]'
  },
]

export default function Journey() {
  return (
    <div className="min-h-screen py-32 px-6 bg-[#FAF9F6] font-serif" id="journey">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[#DE5D83] uppercase tracking-[0.3em] text-xs font-medium">Memories through time</span>
          <h2 className="text-6xl italic text-[#8B4C56] mt-4">The Scrapbook of You</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              className={`relative p-6 pt-12 pb-8 bg-white shadow-xl flex flex-col items-center text-center group cursor-default`}
              style={{ rotate: milestone.rotation }}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              whileHover={{ rotate: '0deg', scale: 1.02, zIndex: 50 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Washi Tape Effect */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-[#FFD1DC]/40 backdrop-blur-sm -rotate-2 z-10 border-x border-dashed border-[#8B4C56]/20" />
              
              {/* Photo Area */}
              <div className={`w-full aspect-square ${milestone.color} rounded-sm mb-6 flex items-center justify-center text-5xl group-hover:scale-105 transition-transform duration-500 overflow-hidden relative`}>
                {milestone.image ? (
                  <img src={milestone.image} alt={milestone.year} className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  milestone.icon
                )}
              </div>

              <span className="text-xl font-medium text-[#B76E79] mb-3">{milestone.year}</span>
              <p className="text-[#8B4C56]/70 leading-relaxed italic text-lg px-2">
                "{milestone.event}"
              </p>

              {/* Decorative sparkle */}
              <div className="absolute bottom-4 right-4 text-xs opacity-20 group-hover:opacity-100 transition-opacity">✨</div>
            </motion.div>
          ))}
          
          {/* Final "Coming Soon" card to fill the aesthetic grid */}
          <motion.div
            className="hidden lg:flex relative p-6 pt-12 pb-8 bg-white/40 border border-dashed border-[#FFD1DC] shadow-sm flex-col items-center justify-center text-center"
            style={{ rotate: '2deg' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-[#8B4C56]/40 italic">And many more chapters to write...</p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
