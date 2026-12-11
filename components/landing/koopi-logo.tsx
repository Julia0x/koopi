import Image from 'next/image'

export function KoopiLogo() {
  return (
    <span className="home-brand" aria-hidden="true">
      <Image className="home-brand-mark" src="/koopi-icon.svg" alt="" width={40} height={40} loading="eager" unoptimized />
      <span>koopi</span>
    </span>
  )
}
