// src/components/sections/Skills.jsx
import SectionHeading from '../ui/SectionHeading'
import SkillCard from '../ui/SkillCard'
import { skills } from '../../assets/data/skills'
import FadeInSection from '../animations/FadeInSection'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="Tools and technologies"
          description="These are the tools and technologies I use to design, develop, and ship projects."
        />

        <div className="grid-2">
          {skills.map((skill, index) => (
            <FadeInSection key={skill.name} delay={index * 0.05}>
              <SkillCard {...skill} />
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  )
}