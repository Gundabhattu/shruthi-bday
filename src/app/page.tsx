import Hero from '@/components/sections/Hero'
import Journey from '@/components/sections/Journey'
import WhyYouAmazing from '@/components/sections/WhyYouAmazing'
import MemoryGallery from '@/components/sections/MemoryGallery'
import QuotesWall from '@/components/sections/QuotesWall'
import OpenWhenLetters from '@/components/sections/OpenWhenLetters'
import BirthdayLetter from '@/components/sections/BirthdayLetter'
import FriendshipMessages from '@/components/sections/FriendshipMessages'
import ButterfliesTogether from '@/components/sections/ButterfliesTogether'
import FinalSurprise from '@/components/sections/FinalSurprise'
import Navbar from '@/components/Navbar'
import FloatingElements from '@/components/FloatingElements'

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden scroll-smooth selection:bg-[#FFD1DC] selection:text-[#8B4C56] relative bg-mesh-gradient">
      <Navbar />
      <FloatingElements />
      
      <section className="min-h-screen">
        <Hero />
      </section>
      
      <section className="min-h-screen">
        <Journey />
      </section>

      <section id="why" className="min-h-screen">
        <WhyYouAmazing />
      </section>

      <section id="gallery" className="min-h-screen">
        <MemoryGallery />
      </section>

      <section id="togetherness" className="min-h-screen">
        <ButterfliesTogether />
      </section>
      
      <section id="quotes" className="min-h-screen">
        <QuotesWall />
      </section>
      
      <section className="min-h-screen">
        <FriendshipMessages />
      </section>

      <section className="min-h-screen">
        <OpenWhenLetters />
      </section>
      
      <section className="min-h-screen">
        <BirthdayLetter />
      </section>
      
      <section id="surprise" className="min-h-screen">
        <FinalSurprise />
      </section>
    </main>
  )
}
