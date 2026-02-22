import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, ArrowUpRight } from "lucide-react";

const PricingSection = () => {
  const [annual, setAnnual] = useState(false);

  const tiers = [
    {
      name: "BESPOKE",
      price: null,
      description: "For enterprise-level projects that need a fully custom approach.",
      features: ["Custom Scope & Timeline", "Dedicated Project Manager", "Priority Support", "Full Brand Strategy"],
      cta: "CONTACT US",
      popular: false,
    },
    {
      name: "STARTER",
      price: annual ? 4799 : 5999,
      description: "Perfect for startups and small businesses ready to establish their brand.",
      features: ["Website Design & Dev", "Basic Brand Identity", "3 Revision Rounds", "30-Day Support"],
      cta: "BOOK THIS PACKAGE",
      popular: false,
    },
    {
      name: "GROWTH",
      price: annual ? 7199 : 8999,
      description: "For growing businesses that need a comprehensive digital transformation.",
      features: ["Everything in Starter", "Full Brand System", "Social Media Templates", "60-Day Support", "Motion Graphics Pack"],
      cta: "BOOK THIS PACKAGE",
      popular: true,
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-8">PRICING</h2>
          <div className="inline-flex items-center gap-4 bg-card border border-border px-2 py-2">
            <button
              onClick={() => setAnnual(false)}
              className={`px-6 py-3 font-heading text-sm tracking-wider transition-colors ${
                !annual ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              MONTHLY
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-6 py-3 font-heading text-sm tracking-wider transition-colors ${
                annual ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              ANNUAL
            </button>
            {!annual && (
              <span className="text-xs text-primary font-heading px-3 py-1 border border-primary">-20%</span>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier, i) => (
            <div
              key={i}
              className={`relative border p-8 flex flex-col ${
                tier.popular
                  ? "border-primary bg-card"
                  : "border-border hover:border-muted-foreground/30"
              } transition-colors duration-300`}
            >
              {tier.popular && (
                <span className="absolute -top-3 left-8 bg-primary text-primary-foreground px-4 py-1 text-xs font-heading tracking-wider">
                  POPULAR
                </span>
              )}

              <h3 className="font-heading text-2xl font-bold text-foreground mb-2">{tier.name}</h3>
              <p className="text-muted-foreground text-sm mb-6">{tier.description}</p>

              {tier.price ? (
                <div className="mb-8">
                  <span className="font-heading text-5xl font-bold text-foreground">
                    ${tier.price.toLocaleString()}
                  </span>
                  <span className="text-muted-foreground text-sm">/mo</span>
                </div>
              ) : (
                <div className="mb-8">
                  <span className="font-heading text-3xl font-bold text-foreground">Custom Quote</span>
                </div>
              )}

              <ul className="space-y-4 mb-8 flex-1">
                {tier.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className={`inline-flex items-center justify-center gap-2 py-4 font-heading text-sm tracking-wider transition-colors ${
                  tier.popular
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-border text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {tier.cta} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
