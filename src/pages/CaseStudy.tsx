import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const projectsData: Record<string, { title: string; category: string; year: string; description: string; challenge: string; solution: string; images: string[] }> = {
  arjuna: {
    title: "ARJUNA",
    category: "Web Design & Branding",
    year: "2024",
    description: "A complete brand identity and website redesign for a fintech startup disrupting the payments space.",
    challenge: "The existing brand felt outdated and failed to communicate the company's innovative technology. The website had poor conversion rates and high bounce rates.",
    solution: "We created a bold, modern identity system paired with a high-performance website focused on clear value propositions and streamlined user journeys.",
    images: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&h=700&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    ],
  },
  bima: {
    title: "BIMA",
    category: "E-Commerce Platform",
    year: "2024",
    description: "A luxury e-commerce platform designed for a premium fashion brand expanding into direct-to-consumer sales.",
    challenge: "The brand needed a digital experience that matched the quality of their physical retail stores while driving online sales.",
    solution: "We designed an immersive shopping experience with rich product storytelling, seamless checkout flows, and a visual identity that translates luxury to digital.",
    images: [
      "https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=1200&h=700&fit=crop",
      "https://images.unsplash.com/photo-1555421689-d68471e189f2?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800&h=500&fit=crop",
    ],
  },
  mandala: {
    title: "MANDALA",
    category: "Brand Identity & Motion",
    year: "2023",
    description: "A vibrant brand identity with dynamic motion graphics for a creative agency expanding globally.",
    challenge: "The agency needed a cohesive brand system that worked across multiple markets and cultural contexts.",
    solution: "We developed a flexible identity system built on geometric principles with an adaptable motion language that feels fresh in any context.",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&h=700&fit=crop",
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=500&fit=crop",
    ],
  },
};

const CaseStudy = () => {
  const { id } = useParams();
  const project = projectsData[id || ""] || projectsData.arjuna;

  return (
    <main className="bg-background min-h-screen">
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <Link to="/works" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-12">
            <ArrowLeft className="w-4 h-4" /> Back to Works
          </Link>

          <div className="grid md:grid-cols-[1fr_auto] gap-8 mb-12">
            <h1 className="font-heading text-5xl md:text-8xl font-bold text-foreground">{project.title}</h1>
            <div className="flex flex-col items-start md:items-end gap-2">
              <span className="text-sm text-muted-foreground">{project.category}</span>
              <span className="text-sm text-muted-foreground">{project.year}</span>
            </div>
          </div>

          <div className="h-[400px] md:h-[600px] overflow-hidden mb-16">
            <img src={project.images[0]} alt={project.title} className="w-full h-full object-cover" />
          </div>

          <div className="grid md:grid-cols-2 gap-16 mb-16">
            <div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">THE CHALLENGE</h3>
              <p className="text-muted-foreground leading-relaxed">{project.challenge}</p>
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">THE SOLUTION</h3>
              <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {project.images.slice(1).map((img, i) => (
              <div key={i} className="h-[300px] overflow-hidden">
                <img src={img} alt={`${project.title} detail ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link to="/contact" className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-5 font-heading text-lg tracking-wider hover:bg-primary/90 transition-colors">
              START A PROJECT <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default CaseStudy;
