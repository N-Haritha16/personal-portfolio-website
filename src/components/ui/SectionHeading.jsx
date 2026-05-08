// src/components/ui/SectionHeading.jsx
export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <header className="mb-8 text-center">
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">{title}</h2>
      {description && (
        <p className="mt-3 text-slate-700">{description}</p>
      )}
    </header>
  )
}