import { Analytics } from '@vercel/analytics/react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Showcase } from './components/Showcase'
import { Features } from './components/Features'
import { Reviews } from './components/Reviews'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFFBF7] text-stone-900">
      <Navbar />
      <main>
        <Hero />
        <Showcase />
        <Features />
        <Reviews />
        <Faq />
      </main>
      <Footer />
      <Analytics />
    </div>
  )
}
