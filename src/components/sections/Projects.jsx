// src/components/sections/Projects.jsx
import SectionHeading from '../ui/SectionHeading'
import ProjectCard from '../ui/ProjectCard'
import { projects } from '../../assets/data/projects'
import FadeInSection from '../animations/FadeInSection'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="At least three real projects with descriptions, tech stack, and GitHub links."
        />

        <div className="grid-3">
          {projects.map((project, index) => (
            <FadeInSection key={project.title} delay={index * 0.08}>
              <ProjectCard {...project} />
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  )
}