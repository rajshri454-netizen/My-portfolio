import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'
import ScrollProgress from '@/components/ScrollProgress'
import CustomCursor from '@/components/CustomCursor'
import BackgroundParticles from '@/components/BackgroundParticles'
import { MotionModeProvider } from '@/components/MotionModeProvider'

export default function Home() {
  return (
    <MotionModeProvider>
      <main>
        <BackgroundParticles />
        <CustomCursor />
        <ScrollProgress />
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </MotionModeProvider>
  )
}