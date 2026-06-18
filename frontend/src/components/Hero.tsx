import { workshop } from '../data/workshop'
import CircuitNode from './CircuitNode'

interface HeroProps {
  onEnrollClick: () => void
}

export default function Hero({ onEnrollClick }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy bg-circuit-grid"
    >
      {/* Soft glow accents — quiet ambient detail, not the page's one bold move */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-teal/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-coral/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-teal/40 bg-teal/10 px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-wide text-teal">
          {workshop.tagline}
        </span>

        <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-tight text-cloud md:text-6xl">
          {workshop.title}
        </h1>

        <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-cloud/70 md:text-lg">
          {workshop.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onEnrollClick}
            className="rounded-md bg-coral px-7 py-3 font-body text-base font-semibold text-navy shadow-card transition hover:brightness-95 active:scale-[0.98]"
          >
            Enroll Now
          </button>
          <span className="font-mono text-sm text-cloud/60">
            Starts {workshop.startDate} · {workshop.fee}
          </span>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
          {[
            { label: 'Age group', value: workshop.ageGroup },
            { label: 'Duration', value: workshop.duration },
            { label: 'Mode', value: workshop.mode },
            { label: 'Fee', value: workshop.fee },
          ].map((item) => (
            <div key={item.label} className="flex items-start gap-2">
              <CircuitNode className="mt-1 h-4 w-4 flex-shrink-0 text-teal" />
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wide text-cloud/50">
                  {item.label}
                </dt>
                <dd className="font-display text-lg font-semibold text-cloud">
                  {item.value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
