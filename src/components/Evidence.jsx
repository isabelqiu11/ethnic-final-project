export default function Evidence({ id, task }) {
  return (
    <aside className="mt-4 rounded-2xl border-l-2 border-terra bg-cream px-4 py-3 ring-1 ring-slate/10">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[0.68rem] font-medium uppercase tracking-[0.16em]">Research placeholder</p>
        <p className="font-mono text-[0.68rem]">{id}</p>
      </div>
      <p className="mt-2 text-sm leading-relaxed">{task}</p>
      <p className="mt-2 font-mono text-[0.68rem] leading-relaxed">
        Citation: [Author, title, year, page or URL]
      </p>
    </aside>
  )
}
