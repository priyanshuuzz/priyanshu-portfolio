import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const allPosts = [
  { slug: "design-trends-2025", title: "DESIGN TRENDS SHAPING 2025", category: "Design", date: "Feb 15, 2025", image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop" },
  { slug: "building-brand-identity", title: "BUILDING A BRAND IDENTITY THAT LASTS", category: "Branding", date: "Feb 8, 2025", image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=400&h=300&fit=crop" },
  { slug: "web-performance-matters", title: "WHY WEB PERFORMANCE MATTERS MORE THAN EVER", category: "Development", date: "Jan 28, 2025", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop" },
  { slug: "power-of-motion-design", title: "THE POWER OF MOTION DESIGN IN BRANDING", category: "Motion", date: "Jan 15, 2025", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop" },
  { slug: "ux-psychology", title: "UX PSYCHOLOGY: DESIGNING FOR HUMAN BEHAVIOR", category: "UX", date: "Jan 5, 2025", image: "https://images.unsplash.com/photo-1555421689-d68471e189f2?w=400&h=300&fit=crop" },
  { slug: "color-theory-digital", title: "COLOR THEORY IN DIGITAL DESIGN", category: "Design", date: "Dec 20, 2024", image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop" },
];

const BlogListing = () => {
  return (
    <main className="bg-background min-h-screen">
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <h1 className="font-heading text-5xl md:text-8xl font-bold text-foreground mb-4">BLOG</h1>
          <p className="text-muted-foreground text-lg mb-16 max-w-lg">
            Insights, thoughts, and perspectives on design, branding, and digital experiences.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {allPosts.map((post) => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="group block">
                <div className="overflow-hidden mb-4 h-[220px]">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" loading="lazy" />
                </div>
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-xs text-primary font-heading tracking-wider">{post.category}</span>
                  <span className="text-xs text-muted-foreground">{post.date}</span>
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground group-hover:text-primary transition-colors">{post.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default BlogListing;
