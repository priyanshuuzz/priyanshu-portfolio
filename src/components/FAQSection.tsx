import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "What is your typical project timeline?", a: "Most projects take 4-8 weeks depending on scope and complexity. We'll provide a detailed timeline during the discovery phase." },
  { q: "Do you work with startups?", a: "Absolutely. We love partnering with ambitious startups and have flexible packages designed to grow with your business." },
  { q: "What's included in your branding packages?", a: "Our branding packages include brand strategy, visual identity, logo design, brand guidelines, and collateral design." },
  { q: "Can you redesign an existing website?", a: "Yes. We specialize in redesigning websites to improve user experience, performance, and visual impact." },
  { q: "Do you offer ongoing support?", a: "We offer 30-60 day post-launch support included in all packages, with optional retainer agreements for ongoing work." },
];

const FAQSection = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-[800px] mx-auto px-6 md:px-10">
        <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-4 text-center">FAQ</h2>
        <p className="text-muted-foreground text-center mb-16">
          Have more questions?{" "}
          <Link to="/contact" className="text-primary hover:underline">Contact us</Link>
        </p>

        <Accordion type="single" collapsible className="space-y-0">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="border-border">
              <AccordionTrigger className="font-heading text-lg text-foreground hover:text-primary hover:no-underline py-6">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
