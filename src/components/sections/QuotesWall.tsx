'use client'
import { motion } from 'framer-motion'

const quotes = [
  "She is a forest in a world of dead trees.",
  "Her soul was too deep for those who liked to keep their feet on the ground.",
  "She was made of stars and sea foam.",
  "Soft heart, strong mind, brave spirit.",
  "Grace meets power in every step she takes.",
  "A queen in her own right."
]

export default function QuotesWall() {
  return (
    <div className="min-h-screen py-24 px-8 bg-mesh-gradient flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full">
        <h2 className="text-4xl font-serif italic text-center text-[#8B4C56] mb-16">Words to live by</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {quotes.map((quote, index) => (
            <motion.div
              key={index}
              className="pinterest-card p-10 bg-white/60 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <span className="text-5xl text-[#FFD1DC] font-serif block mb-4">"</span>
              <p className="text-xl text-[#8B4C56] font-light italic leading-relaxed">
                {quote}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
