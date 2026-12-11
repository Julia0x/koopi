import Image from 'next/image'

const channels = [
  { name: 'Instagram', mark: 'instagram', description: 'Add your shop to your bio or Stories.' },
  { name: 'Facebook', mark: 'facebook', description: 'Pin your storefront to your business page.' },
  { name: 'WhatsApp', mark: 'whatsapp', description: 'Send your full catalog in a chat.' },
  { name: 'Messenger', mark: 'messenger', description: 'Reply with a link customers can order from.' },
] as const

export function IntegrationsSection() {
  return (
    <section id="channels" aria-labelledby="channels-heading" className="home-channels py-20 lg:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-9 px-6 lg:px-12">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">Social selling</p>
          <h2 id="channels-heading" className="home-section-title text-balance">Keep posting. Give people a place to shop.</h2>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">Share your Koopi link wherever your customers already find you.</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((channel) => (
            <li className="home-channel-card" key={channel.mark}>
              <Image src={`/platforms/${channel.mark}.svg`} alt="" width={32} height={32} unoptimized />
              <div className="flex flex-col gap-1.5">
                <h3 className="text-lg font-semibold tracking-tight">{channel.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{channel.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
