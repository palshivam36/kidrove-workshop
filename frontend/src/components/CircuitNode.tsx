interface CircuitNodeProps {
  className?: string
}

/**
 * Small circuit-junction icon: a node with two leads.
 * Used wherever the page needs a marker (outcomes list, hero strip)
 * so the "circuit" idea stays consistent instead of generic bullets.
 */
export default function CircuitNode({ className = '' }: CircuitNodeProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2v6M12 16v6M2 12h6M16 12h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="4" fill="currentColor" />
    </svg>
  )
}
