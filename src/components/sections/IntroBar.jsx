// src/components/sections/IntroBar.jsx
export default function IntroBar() {
  return (
    <section className="w-full bg-slate-100 py-3">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 md:flex-row md:items-center md:justify-between">
        <h2 className="font-display text-sm font-semibold text-slate-800 md:text-base">
          Portfolio
        </h2>

        <div className="flex flex-col gap-1 text-xs text-slate-600 md:flex-row md:gap-6 md:text-sm">
          <span>Frontend Developer</span>
          <span>Based in Andhra Pradesh</span>
          <span>Open to Opportunities</span>
        </div>
      </div>
    </section>
  )
}