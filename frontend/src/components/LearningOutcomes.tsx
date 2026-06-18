import { learningOutcomes } from '../data/workshop'
import CircuitNode from './CircuitNode'

export default function LearningOutcomes() {
  return (
    <section id="outcomes" className="bg-navy">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <span className="font-mono text-xs font-semibold uppercase tracking-wide text-teal">
          Learning outcomes
        </span>
        <h2 className="mt-3 max-w-xl font-display text-3xl font-bold text-cloud md:text-4xl">
          What your child will be able to do
        </h2>

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {learningOutcomes.map((outcome) => (
            <li
              key={outcome.id}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-5"
            >
              <CircuitNode className="mt-1 h-5 w-5 flex-shrink-0 text-teal" />
              <p className="font-body text-base leading-relaxed text-cloud/85">
                {outcome.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
