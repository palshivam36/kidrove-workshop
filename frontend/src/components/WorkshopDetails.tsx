import { workshop } from '../data/workshop'

const specs = [
  {
    label: 'Age group',
    value: workshop.ageGroup,
    note: 'Grouped by age for relevant pacing',
  },
  {
    label: 'Duration',
    value: workshop.duration,
    note: '8 live sessions, twice a week',
  },
  {
    label: 'Mode',
    value: workshop.mode,
    note: 'Live + recorded, join from anywhere',
  },
  {
    label: 'Fee',
    value: workshop.fee,
    note: 'Kit and certificate included',
  },
  {
    label: 'Start date',
    value: workshop.startDate,
    note: 'Seats confirmed on a first-come basis',
  },
]

export default function WorkshopDetails() {
  return (
    <section id="details" className="bg-cloud">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <span className="font-mono text-xs font-semibold uppercase tracking-wide text-coral">
          Workshop specs
        </span>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-bold text-navy md:text-4xl">
          Everything you need to know, at a glance
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {specs.map((spec) => (
            <div
              key={spec.label}
              className="rounded-xl border border-navy/10 bg-white p-5 shadow-card"
            >
              <p className="font-mono text-[11px] font-medium uppercase tracking-wide text-slate">
                {spec.label}
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-navy">
                {spec.value}
              </p>
              <p className="mt-2 font-body text-sm text-slate">{spec.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
