// src/components/sections/Contact.jsx
import SectionHeading from '../ui/SectionHeading'
import SocialLink from '../ui/SocialLink'
import { socialLinks } from '../../assets/data/socialLinks'
import FadeInSection from '../animations/FadeInSection'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s connect"
          description="Reach out through email, GitHub, or LinkedIn."
        />

        <FadeInSection>
          <div className="card flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-slate-900">
                Open to opportunities and collaboration
              </h3>
              <p className="mt-2 text-slate-700">
                Email me at{' '}
                <a
                  className="text-blue-600 underline"
                  href="mailto:23p31a12b0@acet.ac.in"
                >
                  23p31a12b0@acet.ac.in
                </a>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <SocialLink key={link.label} {...link} />
              ))}
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}