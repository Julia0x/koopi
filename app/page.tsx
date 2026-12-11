import { Navigation } from '@/components/landing/navigation'
import { HeroSection } from '@/components/landing/hero-section'
import { FeaturesSection } from '@/components/landing/features-section'
import { HowItWorksSection } from '@/components/landing/how-it-works-section'
import { InfrastructureSection } from '@/components/landing/infrastructure-section'
import { MetricsSection } from '@/components/landing/metrics-section'
import { IntegrationsSection } from '@/components/landing/integrations-section'
import { SecuritySection } from '@/components/landing/security-section'
import { KoopiDemo } from '@/components/landing/koopi-demo'
import { TestimonialsSection } from '@/components/landing/testimonials-section'
import { PricingSection } from '@/components/landing/pricing-section'
import { CtaSection } from '@/components/landing/cta-section'
import { FooterSection } from '@/components/landing/footer-section'

export default function Home() {
  return (
    <div id="top" className="relative min-h-screen overflow-x-clip noise-overlay">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-background focus:p-4">Skip to content</a>
      <Navigation />
      <main id="main-content" className="home-section-flow" tabIndex={-1}>
        <HeroSection />
        <div className="home-handoff home-handoff--hero" aria-hidden="true" />
        <FeaturesSection />
        <div className="home-handoff home-handoff--ink-in" aria-hidden="true" />
        <HowItWorksSection />
        <div className="home-handoff home-handoff--ink-out" aria-hidden="true" />
        <InfrastructureSection />
        <MetricsSection />
        <IntegrationsSection />
        <div className="home-handoff home-handoff--mist-in" aria-hidden="true" />
        <SecuritySection />
        <div className="home-handoff home-handoff--mist-out" aria-hidden="true" />
        <KoopiDemo />
        <TestimonialsSection />
        <PricingSection />
        <CtaSection />
      </main>
      <FooterSection />
    </div>
  )
}
