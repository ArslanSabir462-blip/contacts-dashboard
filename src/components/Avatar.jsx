import { useEffect, useState } from 'react'

function getInitials(name = '') {
  return (
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('') || '?'
  )
}

// Shows the profile picture, or the person's initials when the URL is empty or broken.
export default function Avatar({ src, name, className = 'h-24 w-24 text-2xl' }) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [src])

  const ring = 'rounded-full border-4 border-white ring-1 ring-slate-200'

  if (!src || failed) {
    return (
      <div
        className={`${ring} ${className} flex items-center justify-center bg-brand/10 font-semibold text-brand`}
        role="img"
        aria-label={name}
      >
        {getInitials(name)}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className={`${ring} ${className} object-cover`}
    />
  )
}
