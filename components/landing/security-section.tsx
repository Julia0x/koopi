"use client";

import { useEffect, useState, useRef } from "react";
import { Store, Link2, Banknote, ShoppingBag } from "lucide-react";

const questions = [
  {
    icon: Store,
    title: "Who is Koopi for?",
    description: "Small businesses in Sri Lanka, from home-based makers to shops already taking orders on Instagram or Facebook.",
  },
  {
    icon: Link2,
    title: "Do I have to leave social media?",
    description: "No. Keep posting and talking to customers there. Share your storefront link when they’re ready to browse or order.",
  },
  {
    icon: Banknote,
    title: "How does checkout work?",
    description: "Shops are designed to show prices in Sri Lankan rupees and offer cash on delivery.",
  },
  {
    icon: ShoppingBag,
    title: "Does Try free create a live shop?",
    description: "Not in this preview. You can walk through the setup screens without creating an account, publishing a shop, or being charged.",
  },
];

const topics = ["Storefront", "Social selling", "LKR", "Cash on delivery"];

export function SecuritySection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="faq" ref={sectionRef} className="home-faq-surface relative py-24 lg:py-32 overflow-hidden">
      <div className="home-section-content max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
                FAQ
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
              Good to know
              <br />
              before you sell.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              How Koopi fits alongside your social pages and what to expect from the sample shop.
            </p>

            <div className="flex flex-wrap gap-3">
              {topics.map((topic, index) => (
                <span
                  key={topic}
                  className={`px-4 py-2 border border-foreground/10 text-sm font-mono transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${index * 50 + 200}ms` }}
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Features */}
          <div className="grid gap-6">
            {questions.map((feature, index) => (
              <div
                key={feature.title}
                className={`p-6 border border-foreground/10 hover:border-foreground/20 transition-all duration-500 group ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-10 h-10 flex items-center justify-center border border-foreground/10 group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1 group-hover:translate-x-1 transition-transform duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
