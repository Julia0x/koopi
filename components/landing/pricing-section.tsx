import { ArrowRight, Check } from "lucide-react";

const sellerTypes = [
  {
    name: "Home businesses",
    description: "For makers setting up their first storefront.",
    display: "Make",
    features: ["Show your products together", "List prices in Sri Lankan rupees", "Send one link to interested customers"],
    cta: "See how it works",
    href: "#how-it-works",
    featured: false,
  },
  {
    name: "Social sellers",
    description: "For businesses already selling through posts or DMs.",
    display: "Share",
    features: ["Add your shop link to your bio", "Share it in a post or a message", "Let shoppers order outside the chat"],
    cta: "Explore social selling",
    href: "#channels",
    featured: true,
  },
  {
    name: "Local shops",
    description: "For small stores that want a catalog customers can browse online.",
    display: "Sell",
    features: ["Give customers a storefront", "Show delivery at checkout", "Offer cash on delivery"],
    cta: "Try a sample checkout",
    href: "#demo",
    featured: false,
  },
];

export function PricingSection() {

  return (
    <section id="sellers" className="relative py-32 lg:py-40 border-t border-foreground/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <span className="font-mono text-sm tracking-widest text-muted-foreground uppercase block mb-6">
            For sellers
          </span>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight text-foreground mb-6">
            Built for small
            <br />
            <span className="text-stroke">businesses.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl">
            Whether you make products at home or already run a shop, give customers one place to browse and order online.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-foreground/10">
          {sellerTypes.map((plan) => (
            <div
              key={plan.name}
              className={`relative p-8 lg:p-12 bg-background ${
                plan.featured ? "md:-my-4 md:py-12 lg:py-16 border-2 border-foreground" : ""
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-8 px-3 py-1 bg-foreground text-primary-foreground text-xs font-mono uppercase tracking-widest">
                  Social commerce
                </span>
              )}

              {/* Plan Header */}
              <div className="mb-8">
                <h3 className="font-display text-3xl text-foreground mt-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
              </div>

              <div className="mb-8 pb-8 border-b border-foreground/10 font-display text-5xl lg:text-6xl text-foreground">
                {plan.display}
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-foreground mt-0.5 shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={plan.href}
                className={`w-full px-3 py-4 flex items-center justify-center gap-2 text-center text-sm font-medium transition-all group ${
                  plan.featured
                    ? "bg-foreground text-primary-foreground hover:bg-foreground/90"
                    : "border border-foreground/20 text-foreground hover:border-foreground hover:bg-foreground/5"
                }`}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
