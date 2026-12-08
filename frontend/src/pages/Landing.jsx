import Navbar from '../components/landing/Navbar'
import Hero from '../components/landing/Hero'
import LogoStrip from '../components/landing/LogoStrip'
import PainPoints from '../components/landing/PainPoints'
import Features from '../components/landing/Features'
import HowItWorks from '../components/landing/HowItWorks'
import ProductShowcase from '../components/landing/ProductShowcase'
import AIFeatures from '../components/landing/AIFeatures'
import Industries from '../components/landing/Industries'
import Testimonials from '../components/landing/Testimonials'
import CTA from '../components/landing/CTA'
import FAQ from '../components/landing/FAQ'
import Footer from '../components/landing/Footer'

export default function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoStrip />
        <PainPoints />
        <Features />
        <HowItWorks />
        <ProductShowcase />
        <AIFeatures />
        <Industries />
        <Testimonials />
        <CTA />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
