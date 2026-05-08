// src/App.jsx
import Navbar from './components/layout/Navbar'
import IntroBar from './components/sections/IntroBar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <IntroBar />

      {/* Full-width flex, but with a centered inner box */}
      <main className="flex w-full justify-center">
        <div className="w-full max-w-4xl border border-dashed border-red-400">
          <Hero />
          <About />
          <Projects />
          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  )
}