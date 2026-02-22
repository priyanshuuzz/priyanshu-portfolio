import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const posts = [
  {
    slug: "design-trends-2025",
    title: "DESIGN TRENDS SHAPING 2025",
    category: "Design",
    date: "Feb 15, 2025",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop",
  },
  {
    slug: "building-brand-identity",
    title: "BUILDING A BRAND IDENTITY THAT LASTS",
    category: "Branding",
    date: "Feb 8, 2025",
    image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=400&h=300&fit=crop",
  },
  {
    slug: "web-performance-matters",
    title: "WHY WEB PERFORMANCE MATTERS MORE THAN EVER",
    category: "Development",
    date: "Jan 28, 2025",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
  },
];

const BlogPreviewSection = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between mb-16">
          <div>
            <span className="text-sm text-muted-foreground tracking-widest mb-4 block">(BLOG)</span>
            <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground">
              LATEST INSIGHTS
            </h2>
          </div>
          <Link
            to="/blog"
            className="hidden md:inline-flex items-center gap-2 text-primary font-heading tracking-wider hover:gap-4 transition-all"
          >
            SEE ALL <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group block"
            >
              <div className="overflow-hidden mb-4 h-[220px]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center gap-4 mb-3">
                <span className="text-xs text-primary font-heading tracking-wider">{post.category}</span>
                <span className="text-xs text-muted-foreground">{post.date}</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                {post.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreviewSection;
