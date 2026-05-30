'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const messages = [
  {
    name: "Meghana",
    content: "Heyy Shruthyyy ❤️\nWishing you the happiest birthdayyy💕\n\nI still keep thinking about all those beautiful days we spent together… all the little moments, the endless talks, the way we laughed so loudly at the dumbest things, and how happy I used to feel just being around you. Those memories still mean so much to me.\n\nNo matter how many years pass, I still see the same person in youuu. You haven’t changed at all — still the sweetest, softest, and most genuine person ever. And honestly, seeing you smile has always been one of my favorite things.\n\nI really miss us sometimes… I miss how close we were, how naturally we understood each other, and how special everything felt when you were around.\n\nThere’s something I always wanted to tell you but never really could!! I truly loved what we had, and a part of me will always hold you close to my heart and love you the same, no matter how much time passes\nSometimes I wish I could go back to those days again… the days when we spent all our time together, cared for each other so deeply, and made each other happy.\nNd You're so hard to find!!\nNd I'm sure he's so lucky to have you in his life!!\nI hope you get everything you’ve ever wished for in life, because you truly deserve all them.\nI love youuu sm:))❤️"
  },
  {
    name: "Vaishu",
    content: "happiiestt birthdayy shruthyy dii i've always admired you\nyou've got this spark on your face a pretty smile and beautiful eyes. you are such a kind person and a pure hearted soul i hope you get everything you wish for in life and always find people who are as sweet as you. I love watching your stories your edits and your posts you living the life i always wished for. stayy this kind and happyy forever. ily for the person you are.🖤 mwah sending sm energy and love to you<3"
  },
  {
    name: "Mahalakshmi",
    content: "happy birthday shruthy ♡\n*prettiest!\ni genuinely hope this year feels kinder to you in every way possible. prettier skies, peaceful nights and people who make life feel lighter to carry. i hope you laugh a lot, create a lot, romanticise your tiny moments.\nthe internet feels a little softer because of your edits, your page has this comforting feeling to it, and i think that’s what makes people stay.\ni hope more people discover your work and appreciate the feeling behind it, *im so happy for manasu palike, your intent behind it worked.\nand even though we’re online friends, i’m really glad our paths crossed here.\nfrom supporting each other’s random phases, talking to you has always felt easy and natural.\ni think we’ve both been a quiet little space for each other in small ways without even realising it.\nhope you have the nicest birthday <3\n*will give you a real tight hug when we meet, i admire you🤍"
  },
  {
    name: "Anishka",
    content: "Happy Birthday, Shruthi !!🥳\n\nYou're such a sweet and wonderful person, and I still remember the way I use to call you as Shrus 🤭\n\nWishing you a day full of happiness and all your favorite things. Have the best birthday! 💖"
  },
  {
    name: "Ananya",
    content: "Happy Birthday, Shruthi! \n\nWishing you nothing but the best and lots of happiness. It’s been a while since we last caught up, but I hope you’re doing great. Have a wonderful birthday!"
  },
  {
    name: "Keerthika",
    content: "Happy Birthday, Shruthiiiii. 💕\n\nI hope this year brings you the kind of happiness that stays, the kind of peace that calms your heart, and the kind of love that reminds you how deeply valued you are. Never stop believing in yourself, because there is something truly special about the person you are.\n\nMay every beautiful thing you've been waiting for find you this year.\n\nWishing you a birthday as lovely as you are. 🌸🤍"
  }
]

export default function FriendshipMessages() {
  return (
    <div className="min-h-screen py-24 px-8 bg-[#FFF5F7] flex flex-col items-center">
      <motion.h2 
        className="text-5xl md:text-6xl font-serif italic text-[#8B4C56] mb-16 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Messages from <span className="text-[#DE5D83]">Friends</span>
      </motion.h2>

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {messages.map((msg, index) => (
          <MessageCard key={index} msg={msg} index={index} />
        ))}
      </div>
    </div>
  )
}

function MessageCard({ msg, index }: { msg: typeof messages[0], index: number }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const maxLength = 150
  const isLong = msg.content.length > maxLength

  return (
    <motion.div
      className="bg-white/80 backdrop-blur-md p-6 rounded-[2rem] border-2 border-[#FFD1DC] shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-fit"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-[#FFD1DC] flex-shrink-0 flex items-center justify-center text-[#8B4C56] font-serif italic font-bold text-sm">
          {msg.name[0]}
        </div>
        <h3 className="text-xl font-serif text-[#8B4C56]">{msg.name}</h3>
      </div>
      
      <div className="relative">
        <p className={`text-[#8B4C56]/80 font-light leading-relaxed text-sm whitespace-pre-wrap ${!isExpanded && isLong ? 'line-clamp-4' : ''}`}>
          {msg.content}
        </p>
        
        {isLong && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-3 text-[#DE5D83] text-xs font-medium hover:underline focus:outline-none"
          >
            {isExpanded ? 'Read Less' : 'Read More...'}
          </button>
        )}
      </div>
    </motion.div>
  )
}
