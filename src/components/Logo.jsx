import { useId } from 'react'
import rafiqAvatar from '../assets/rafiq-avatar.webp'

export function Mark({ className = '', title = 'شعار NEXO' }) {
  const baseId = useId().replace(/:/g, '')
  const ringId = `${baseId}-ring`
  const discId = `${baseId}-disc`
  const glossId = `${baseId}-gloss`
  const owlClipId = `${baseId}-owl-clip`

  return (
    <svg className={className} viewBox="0 0 64 64" role="img" aria-label={title}>
      <defs>
        <linearGradient id={ringId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE39A" />
          <stop offset="0.5" stopColor="#F5C24B" />
          <stop offset="1" stopColor="#C98F1E" />
        </linearGradient>
        <radialGradient id={discId} cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#2FA7C4" />
          <stop offset="1" stopColor="#123B5C" />
        </radialGradient>
        <linearGradient id={glossId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity=".2" />
          <stop offset=".46" stopColor="#FFFFFF" stopOpacity=".035" />
          <stop offset="1" stopColor="#050414" stopOpacity=".18" />
        </linearGradient>
        <clipPath id={owlClipId} clipPathUnits="userSpaceOnUse">
          <circle cx="32" cy="32" r="22" />
        </clipPath>
      </defs>
      <circle cx="32" cy="32" r="31" fill="#0B0A1F" stroke="rgba(255,227,154,.5)" strokeWidth="1" />
      <circle cx="32" cy="32" r="28.5" fill="none" stroke={`url(#${ringId})`} strokeWidth="4" />
      <circle cx="32" cy="32" r="24.5" fill={`url(#${discId})`} />
      <image
        href={rafiqAvatar}
        x="10"
        y="10"
        width="44"
        height="44"
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${owlClipId})`}
      />
      <circle cx="32" cy="32" r="22" fill={`url(#${glossId})`} clipPath={`url(#${owlClipId})`} />
      <circle cx="32" cy="32" r="24.5" fill="none" stroke="rgba(255,227,154,.58)" strokeWidth="1.2" />
      <path d="M40.6 12.6l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1Z" fill="#FFE39A" />
    </svg>
  )
}

export function Wordmark({ compact = false, lang = 'ar' }) {
  return (
    <span className={`brand ${compact ? 'brand-compact' : ''}`}>
      <Mark title={lang === 'en' ? 'NEXO logo with Rafiq the owl' : 'شعار NEXO مع رفيق البومة'} />
      <span className="brand-txt">
        <b>NEXO</b>
        {!compact && lang !== 'en' && <span>نيكسو</span>}
      </span>
    </span>
  )
}

export function Shield({ className = '' }) {
  const gradientId = `${useId().replace(/:/g, '')}-shield`
  return (
    <svg className={className} viewBox="0 0 48 52" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7CF7C0" />
          <stop offset="1" stopColor="#1FA97A" />
        </linearGradient>
      </defs>
      <path d="M24 2l20 7v17c0 12-8.6 20.4-20 24C12.6 46.4 4 38 4 26V9z" fill={`url(#${gradientId})`} opacity=".18" />
      <path d="M24 2l20 7v17c0 12-8.6 20.4-20 24C12.6 46.4 4 38 4 26V9z" fill="none" stroke={`url(#${gradientId})`} strokeWidth="2.2" />
      <path d="M16.5 26.5l5.4 5.4 10-11" fill="none" stroke="#4BE3A0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
