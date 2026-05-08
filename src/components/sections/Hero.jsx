// src/components/sections/Hero.jsx
import { ArrowRight } from 'lucide-react'
import FadeInSection from '../animations/FadeInSection'
import ParallaxBlob from '../animations/ParallaxBlob'
import Button from '../ui/Button'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28">
      <ParallaxBlob />

      <div className="grid items-center gap-10 px-4 md:grid-cols-2">
        {/* Text side */}
        <FadeInSection>
          <div className="max-w-md">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-600">
              Frontend Developer
            </p>

            <h1 className="font-display text-base font-semibold leading-snug text-slate-700 md:text-xl">
              Hi, I’m Haritha Nallamilli.
              <br />
              I build modern digital experiences.
            </h1>

            <p className="mt-3 text-sm text-slate-700 md:text-base">
              I design and develop responsive, accessible, and animated portfolio interfaces with
              clean structure and smooth motion.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <Button href="#projects">
                View My Work <ArrowRight size={16} />
              </Button>
              <Button href="mailto:23p31a12b0@acet.ac.in" variant="secondary">
                Contact Me
              </Button>
            </div>
          </div>
        </FadeInSection>

        {/* Image side */}
        <FadeInSection delay={0.2}>
          <div className="card relative mx-auto max-w-md overflow-hidden p-4 shadow-glow">
            <img
              src="/images/hero.webp"
              alt="Haritha Nallamilli portrait"
              className="mx-auto h-56 w-56 rounded-2xl object-cover shadow-glow md:h-64 md:w-64"
            />
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}