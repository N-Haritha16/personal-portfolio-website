// src/components/sections/About.jsx
import FadeInSection from '../animations/FadeInSection'
import SectionHeading from '../ui/SectionHeading'

export default function About() {
  return (
    <section id="about" className="px-4 py-16">
      <div className="space-y-8">
        <SectionHeading
          eyebrow="About"
          title="A little about me"
          description="This section reflects my real background, interests, and current learning focus."
        />

        <div className="grid items-center gap-10 md:grid-cols-2">
          <FadeInSection>
            <img
              src="/images/about.webp"
              alt="About Haritha"
              className="mx-auto h-40 w-40 rounded-2xl object-cover md:h-48 md:w-48"
            />
          </FadeInSection>

          <FadeInSection delay={0.1}>
            <div className="card p-6 text-slate-700">
              <p className="mb-4">
                I’m a frontend-focused developer who enjoys turning ideas into fast, polished interfaces.
              </p>
              <p className="mb-4">
                I care about responsive design, accessibility, and motion that feels purposeful instead of
                distracting.
              </p>
              <p>
                Currently, I’m building stronger UI systems, improving animation quality, and refining
                production-ready portfolio work.
              </p>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  )
}