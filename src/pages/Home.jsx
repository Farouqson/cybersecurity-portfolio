import { useEffect } from 'react'
import Hero from '../components/sections/Hero.jsx'
import ExpertiseStrip from '../components/sections/ExpertiseStrip.jsx'
import AboutPreview from '../components/sections/AboutPreview.jsx'
import SkillsGrid from '../components/sections/SkillsGrid.jsx'
import FeaturedProjects from '../components/sections/FeaturedProjects.jsx'
import ToolsSection from '../components/sections/ToolsSection.jsx'
import CTABanner from '../components/sections/CTABanner.jsx'

export default function Home() {
  useEffect(() => {
    document.title = 'Farouk Adams | Cybersecurity Analyst'
  }, [])

  return (
    <>
      <Hero />
      <ExpertiseStrip />
      <AboutPreview />
      <SkillsGrid />
      <FeaturedProjects />
      <ToolsSection />
      <CTABanner />
    </>
  )
}