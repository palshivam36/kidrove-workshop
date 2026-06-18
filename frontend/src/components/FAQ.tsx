import { useState } from 'react'
import { faqs } from '../data/workshop'

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null)

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <section id="faq" className="bg-cloud">
      <div className="mx-auto max-w-3xl px-5 py-20">
        <span className="font-mono text-xs font-semibold uppercase tracking-wide text-coral">
          FAQ
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy md:text-4xl">
          Questions parents ask us
        </h2>

        <div className="mt-8 divide-y divide-navy/10 rounded-xl border border-navy/10 bg-white shadow-card">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-display text-base font-semibold text-navy">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border border-navy/15 font-mono text-sm text-navy transition-transform ${
                      isOpen ? 'rotate-45 border-coral text-coral' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <p className="px-5 pb-5 font-body text-sm leading-relaxed text-slate">
                    {faq.answer}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
