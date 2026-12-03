export function SiteMark({ className = 'h-9 w-9' }) {
  return (
    <svg className={className} viewBox="0 0 36 36" aria-hidden="true">
      <rect x="3" y="6" width="20" height="24" rx="5" fill="#DDD1C3" />
      <rect
        x="11"
        y="4"
        width="20"
        height="24"
        rx="5"
        fill="#F6F1E9"
        stroke="#B97865"
        strokeWidth="1.5"
      />
      <path
        d="M16 13.5h11M16 18h8"
        stroke="#283B49"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function ArrowIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
