export default function SkillCard({ name, level }) {
  return (
    <div className="card p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-semibold text-white">{name}</span>
        <span className="text-sm text-slate-300">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" style={{ width: `${level}%` }} />
      </div>
    </div>
  )
}