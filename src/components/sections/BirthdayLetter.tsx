'use client'
import { motion } from 'framer-motion'

export default function BirthdayLetter() {
  return (
    <div className="min-h-screen py-24 px-8 bg-[#FFF9F9] flex items-center justify-center relative overflow-hidden" id="letter">
      {/* Background Decorative Emojis */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-10 left-10 text-4xl opacity-20"
      >
        🌸
      </motion.div>
      <motion.div 
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-20 text-4xl opacity-20"
      >
        ✨
      </motion.div>
      <motion.div 
        animate={{ x: [0, 30, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 right-10 text-4xl opacity-20"
      >
        🦋
      </motion.div>

      <motion.div 
        className="max-w-2xl w-full bg-white p-12 md:p-20 shadow-2xl rounded-[3rem] border-2 border-[#FFD1DC]/40 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {/* Inner Decorative Border */}
        <div className="absolute inset-4 border border-dashed border-[#FFD1DC]/60 rounded-[2.5rem] pointer-events-none" />

        {/* Wax Seal / Stamp Effect */}
        <motion.div 
          initial={{ scale: 0, rotate: -45 }}
          whileInView={{ scale: 1, rotate: -15 }}
          className="absolute -top-6 -left-6 w-24 h-24 bg-[#DE5D83] rounded-full flex items-center justify-center text-white text-3xl shadow-lg border-4 border-white z-20"
        >
          💌
        </motion.div>

        <div className="absolute -top-10 -right-10 text-8xl opacity-10 rotate-12">🌹</div>
        <div className="absolute -bottom-10 -left-10 text-8xl opacity-10 -rotate-12">🕯️</div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="font-serif italic text-[#B76E79] text-2xl mb-8 relative"
        >
          Dear Shruthi❤️
        </motion.p>
        
        <div className="space-y-6 text-[#8B4C56] leading-relaxed font-light text-lg relative">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="font-bold text-[#DE5D83] text-xl"
          >
            Happy 22nd Birthday!!
          </motion.p>
          
          {[
            "Words will honestly never be enough to describe how much you mean to me. I feel so lucky to have you in my life, and I genuinely don't know what I'd do without you. Thank you for understanding me in ways nobody else does and for always being there, no matter what.",
            "One thing I'll never get tired of is listening to you. From your crush stories, random updates, funny incidents, dramatic moments, and even the sad things going on in your life — I could listen to you talk forever. Every conversation with you somehow becomes one of my favorite parts of the day.",
            "I hope you know that I'll always be here for you, through every high and every low. No matter where life takes us, you'll always have me in your corner. And honestly, knowing that I have you too makes everything feel a little easier.",
            "You have such a beautiful soul, Shruthi. You're one of the kindest, strongest, and most genuine people I've ever met. I'm so proud of the person you've become and the way you've handled everything life has thrown at you. You're much braver than you give yourself credit for.",
            "I pray that this year brings you nothing but happiness, peace, good health, success, and all the love you deserve. I hope all your dreams come true and that life surprises you with beautiful things when you least expect them.",
            "Thank you for always supporting me, believing in me, and rooting for me even when I don't believe in myself. I'll always be rooting for you too — today, tomorrow, and every day after that.",
            "You deserve the entire world and more.",
            "I love you so much. Happy 22nd birthday, my girl. 🤍✨"
          ].map((text, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + (i * 0.1) }}
            >
              {text}
            </motion.p>
          ))}

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="font-serif italic pt-8"
          >
            With all my love,<br/>
            <span className="text-[#DE5D83] text-3xl font-bold inline-block mt-2 hover:scale-110 transition-transform cursor-default">
              Vishwahitha.
            </span>
          </motion.p>
        </div>

        {/* Floating Sparks inside the letter */}
        <div className="absolute bottom-10 right-10 flex gap-2">
          <span className="animate-bounce delay-75">✨</span>
          <span className="animate-bounce delay-150">💖</span>
        </div>
      </motion.div>
    </div>
  )
}
