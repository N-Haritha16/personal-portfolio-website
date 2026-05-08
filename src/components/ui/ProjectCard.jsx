import Badge from './Badge'

export default function ProjectCard({ title, description, tech, github, demo, image }) {
  return (
    <article className="card overflow-hidden">
      <img
        src={image}
        alt={title}
        className="h-40 w-full rounded-xl object-cover md:h-44"
      />
      <div className="p-5">
        <h3 className="mb-2 text-xl font-bold text-white">{title}</h3>
        <p className="mb-4 text-sm leading-6 text-slate-300">{description}</p>
        <div className="mb-5 flex flex-wrap gap-2">
          {tech.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <a className="btn-primary" href={github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          {demo && (
            <a className="btn-secondary" href={demo} target="_blank" rel="noreferrer">
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}