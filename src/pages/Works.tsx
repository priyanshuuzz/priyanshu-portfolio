import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const allProjects = [
  { id: "arjuna", number: "01", title: "ARJUNA", category: "Web Design & Branding", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop" },
  { id: "bima", number: "02", title: "BIMA", category: "E-Commerce Platform", image: "https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=800&h=600&fit=crop" },
  { id: "mandala", number: "03", title: "MANDALA", category: "Brand Identity & Motion", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop" },
  { id: "surya", number: "04", title: "SURYA", category: "Mobile App Design", image: "https://images.unsplash.com/photo-1555421689-d68471e189f2?w=800&h=600&fit=crop" },
  { id: "dewi", number: "05", title: "DEWI", category: "Social Media Campaign", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop" },
  { id: "garuda", number: "06", title: "GARUDA", category: "Full Brand Overhaul", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop" },
];

const WorksPage = () => {
  return (
    <main className="bg-background min-h-screen">
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <h1 className="font-heading text-5xl md:text-8xl font-bold text-foreground mb-4">ALL WORKS</h1>
          <p className="text-muted-foreground text-lg mb-16 max-w-lg">
            A curated selection of projects showcasing our approach to design, branding, and digital experiences.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {allProjects.map((project) => (
              <Link key={project.id} to={`/works/${project.id}`} className="group block">
                <div className="overflow-hidden mb-4 h-[300px] md:h-[400px]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-heading text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-muted-foreground text-sm">{project.category}</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default WorksPage;
