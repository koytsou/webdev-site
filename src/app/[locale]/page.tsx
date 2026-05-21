import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import Process from '@/components/sections/Process'
import Portfolio from '@/components/sections/Portfolio'
import WhyChooseMe from '@/components/sections/WhyChooseMe'
import FAQ from '@/components/sections/FAQ'
import RequestForm from '@/components/sections/RequestForm'

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Process />
        <Portfolio />
        <WhyChooseMe />
        <FAQ />
        <RequestForm />
      </main>
      <Footer />
    </>
  )
}
