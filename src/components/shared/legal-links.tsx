import { Link } from 'react-router-dom'

interface LegalLinksProps {
  className?: string
}

export function LegalLinks({ className = '' }: LegalLinksProps) {
  return (
    <nav
      className={`flex items-center justify-center gap-2 text-xs text-on-surface-variant ${className}`}
      aria-label="Legal"
    >
      <Link to="/privacy" className="hover:text-primary hover:underline">
        Privacy Policy
      </Link>
      <span aria-hidden="true">·</span>
      <Link to="/terms" className="hover:text-primary hover:underline">
        Terms
      </Link>
    </nav>
  )
}
