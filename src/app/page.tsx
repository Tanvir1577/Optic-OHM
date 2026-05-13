'use client'

import Navigation from '@/components/optic-ohm/navigation'
import HeroSection from '@/components/optic-ohm/hero-section'
import ThreeZeroOverview from '@/components/optic-ohm/three-zero-overview'
import EnergyEngine from '@/components/optic-ohm/energy-engine'
import IndustryEngine from '@/components/optic-ohm/industry-engine'
import EmploymentEngine from '@/components/optic-ohm/employment-engine'
import EnvironmentEngine from '@/components/optic-ohm/environment-engine'
import AIControlEngine from '@/components/optic-ohm/ai-control-engine'
import SystemFlow from '@/components/optic-ohm/system-flow'
import InteractiveSimulation from '@/components/optic-ohm/interactive-simulation'
import SmartCityView from '@/components/optic-ohm/smart-city-view'
import FinalVision from '@/components/optic-ohm/final-vision'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050510] text-white overflow-x-hidden">
      <Navigation />
      <main>
        <HeroSection />

        <div className="section-divider" />

        <ThreeZeroOverview />

        <div className="section-divider" />

        <EnergyEngine />

        <div className="section-divider" />

        <IndustryEngine />

        <div className="section-divider" />

        <EmploymentEngine />

        <div className="section-divider" />

        <EnvironmentEngine />

        <div className="section-divider" />

        <AIControlEngine />

        <div className="section-divider" />

        <SystemFlow />

        <div className="section-divider" />

        <InteractiveSimulation />

        <div className="section-divider" />

        <SmartCityView />

        <div className="section-divider" />

        <FinalVision />
      </main>
    </div>
  )
}
