import { workshop } from '../data/workshop'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-center font-body text-sm text-cloud/50 md:flex-row md:text-left">
        <p>© {new Date().getFullYear()} Kidrove. All rights reserved.</p>
        <p>
          Questions about the {workshop.title}?{' '}
          <a href="mailto:hello@kidrove.com" className="text-teal hover:underline">
            hello@kidrove.com
          </a>
        </p>
      </div>
    </footer>
  )
}
