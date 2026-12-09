import About from '@/components/sections/About'
import Contact from '@/components/sections/Contact'
import Hero from '@/components/sections/Hero'
import Marquee from '@/components/sections/Marquee'
import Process from '@/components/sections/Process'
import Services from '@/components/sections/Services'
import Work from '@/components/sections/Work'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Services />
      <Work />
      <About />
      <Process />
      <Contact />
    </>
  )
}
