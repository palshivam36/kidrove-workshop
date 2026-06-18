interface NavbarProps {
  onEnrollClick: () => void
}

export default function Navbar({ onEnrollClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-teal text-navy font-display font-bold">
            K
          </span>
          <span className="font-display text-lg font-semibold text-cloud">
            kidrove
          </span>
        </a>

        <nav className="hidden items-center gap-8 font-body text-sm text-cloud/80 md:flex">
          <a href="#details" className="transition hover:text-cloud">
            Details
          </a>
          <a href="#outcomes" className="transition hover:text-cloud">
            What you&apos;ll learn
          </a>
          <a href="#faq" className="transition hover:text-cloud">
            FAQ
          </a>
        </nav>

        <button
          type="button"
          onClick={onEnrollClick}
          className="rounded-md bg-coral px-4 py-2 font-body text-sm font-semibold text-navy transition hover:brightness-95"
        >
          Enroll Now
        </button>
      </div>
    </header>
  )
}
