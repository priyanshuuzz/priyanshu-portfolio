import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: "arjuna",
    number: "01",
    title: "ARJUNA",
    category: "Web Design & Branding",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop",
  },
  {
    id: "bima",
    number: "02",
    title: "BIMA",
    category: "E-Commerce Platform",
    image: "https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=800&h=600&fit=crop",
  },
  {
    id: "mandala",
    number: "03",
    title: "MANDALA",
    category: "Brand Identity & Motion",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop",
  },
];

const WorksSection = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between mb-16">
          <div>
            <span className="text-sm text-muted-foreground tracking-widest mb-4 block">(LATEST WORK)</span>
            <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground">
              SELECTED PROJECTS
            </h2>
          </div>
          <Link
            to="/works"
            className="hidden md:inline-flex items-center gap-2 text-primary font-heading tracking-wider hover:gap-4 transition-all"
          >
            MORE PROJECTS <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-8">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/works/${project.id}`}
              className="group block"
            >
              <div className="grid md:grid-cols-[auto_1fr] gap-6 md:gap-12 items-center border-t border-border pt-8">
                <span className="font-heading text-6xl md:text-8xl font-bold text-muted-foreground/20 group-hover:text-primary/40 transition-colors duration-500">
                  {project.number}
                </span>
                <div className="grid md:grid-cols-[1fr_auto] gap-6 items-center">
                  <div>
                    <h3 className="font-heading text-3xl md:text-5xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mt-2">{project.category}</p>
                  </div>
                  <div className="overflow-hidden w-full md:w-[300px] h-[200px]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <Link
          to="/works"
          className="md:hidden inline-flex items-center gap-2 text-primary font-heading tracking-wider mt-12 hover:gap-4 transition-all"
        >
          MORE PROJECTS <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
};

export default WorksSection;
