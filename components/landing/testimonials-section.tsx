"use client";

import { useEffect, useState } from "react";

const testimonials = [
  {
    quote: "Show your handmade pieces in one catalog, so people can see what’s available without sending a message first.",
    author: "Makers",
    role: "Example",
    company: "Handmade homeware",
    metric: "A browsable catalog",
  },
  {
    quote: "Put the latest collection in your Instagram bio so buyers can browse beyond the post that brought them in.",
    author: "Boutiques",
    role: "Example",
    company: "Clothing and accessories",
    metric: "A link in your bio",
  },
  {
    quote: "List your prices in rupees and show customers the order total before they choose cash on delivery.",
    author: "Home businesses",
    role: "Example",
    company: "Gifts and small-batch goods",
    metric: "LKR checkout",
  },
  {
    quote: "Send the same shop link when someone asks what you sell, instead of sending a new set of photos every time.",
    author: "Social sellers",
    role: "Example",
    company: "Instagram and Facebook",
    metric: "One link to share",
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasSelectedExample, setHasSelectedExample] = useState(false);

  useEffect(() => {
    if (hasSelectedExample || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setIsAnimating(true);
      fadeTimer = setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
        setIsAnimating(false);
      }, 300);
    }, 7500);
    return () => { clearInterval(interval); clearTimeout(fadeTimer); };
  }, [hasSelectedExample]);

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section className="relative py-32 lg:py-40 border-t border-foreground/10 lg:pb-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Label */}
        <div className="flex items-center justify-between gap-4 mb-16">
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Ways to use Koopi
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {String(activeIndex + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </span>
        </div>

        {/* Main Quote */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-8">
            <div
              className={`transition-all duration-300 ${
                isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
              }`}
            >
              <p className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-foreground">
                {activeTestimonial.quote}
              </p>
            </div>

            {/* Author */}
            <div
              className={`mt-12 flex items-center gap-6 transition-all duration-300 delay-100 ${
                isAnimating ? "opacity-0" : "opacity-100"
              }`}
            >
              <div className="w-16 h-16 rounded-full bg-foreground/5 border border-foreground/10 flex items-center justify-center">
                <span className="font-display text-2xl text-foreground">
                  {activeTestimonial.author.charAt(0)}
                </span>
              </div>
              <div>
                <p className="text-lg font-medium text-foreground">{activeTestimonial.author}</p>
                <p className="text-muted-foreground">
                  {activeTestimonial.role}, {activeTestimonial.company}
                </p>
              </div>
            </div>
          </div>

          {/* Metric Highlight */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <div
              className={`p-8 border border-foreground/10 transition-all duration-300 ${
                isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"
              }`}
            >
              <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase block mb-4">
                Koopi feature
              </span>
              <p className="font-display text-3xl md:text-4xl text-foreground">
                {activeTestimonial.metric}
              </p>
            </div>

            {/* Navigation Dots */}
            <div className="flex gap-2 mt-8">
              {testimonials.map((example, idx) => (
                <button
                  key={example.author}
                  type="button"
                  aria-label={`Show example for ${example.author.toLowerCase()}`}
                  aria-pressed={idx === activeIndex}
                  onClick={() => { setHasSelectedExample(true); setIsAnimating(false); setActiveIndex(idx); }}
                  className="group flex h-8 min-w-7 items-center justify-center"
                >
                  <span className={`h-2 transition-all duration-300 ${idx === activeIndex ? 'w-8 bg-foreground' : 'w-2 bg-foreground/35 group-hover:bg-foreground/60'}`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Company Logos Marquee Label */}
        <div className="mt-24 pt-12 border-t border-foreground/10">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase mb-8 text-center">
For small businesses across Sri Lanka
          </p>
        </div>
      </div>
      
      {/* Full-width marquee outside container */}
      <div className="w-full">
        <div className="flex w-max items-center marquee">
          {[...Array(2)].map((_, setIdx) => (
            <div key={setIdx} className="flex gap-16 items-center shrink-0 pr-16" aria-hidden={setIdx > 0}>
              {["Boutiques", "Ceramic studios", "Gift shops", "Jewellery makers", "Homeware brands", "Artists", "Candle makers", "Small-batch producers"].map(
                (company) => (
                  <span
                    key={`${setIdx}-${company}`}
                    className="font-display text-xl md:text-2xl text-foreground/30 whitespace-nowrap hover:text-foreground transition-colors duration-300"
                  >
                    {company}
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
