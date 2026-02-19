function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8 sm:mb-10">
      <p className="font-display text-xs uppercase tracking-[0.3em] text-cyan-300/85">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 max-w-2xl text-slate-300">{subtitle}</p>}
    </div>
  )
}

export default SectionHeading
