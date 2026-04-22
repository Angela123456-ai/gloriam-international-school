function LogoMark({ className = 'h-9 w-9' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="logo-gold" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fbbf24" />
          <stop offset="1" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <path
        d="M32 4c7 8 18 7 24 10v22c0 16-10 24-24 28C18 60 8 52 8 36V14c6-3 17-2 24-10Z"
        fill="#0b2a52"
        stroke="url(#logo-gold)"
        strokeWidth="3"
      />
      <path
        d="M22 26c4-4 16-4 20 0v14c-4 3-16 3-20 0V26Z"
        fill="white"
        opacity="0.95"
      />
      <path
        d="M24 28c2-2 14-2 16 0M24 34c2-2 14-2 16 0"
        stroke="#0b2a52"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M32 16c2 2 4 5 4 8 0 4-2 7-4 9-2-2-4-5-4-9 0-3 2-6 4-8Z"
        fill="url(#logo-gold)"
      />
      <path d="M32 12v20" stroke="#fbbf24" strokeWidth="2" />
    </svg>
  )
}

export default LogoMark
