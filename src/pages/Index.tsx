import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeSection from "@/components/MarqueeSection";
import AboutSection from "@/components/AboutSection";
import WorksSection from "@/components/WorksSection";
import StatsSection from "@/components/StatsSection";
import FeaturedTestimonial from "@/components/FeaturedTestimonial";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import BlogPreviewSection from "@/components/BlogPreviewSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="bg-background min-h-screen">
      <Navbar />
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <WorksSection />
      <StatsSection />
      <FeaturedTestimonial />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <BlogPreviewSection />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
