import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const postsData: Record<string, { title: string; category: string; date: string; image: string; content: string[] }> = {
  "design-trends-2025": {
    title: "DESIGN TRENDS SHAPING 2025",
    category: "Design",
    date: "Feb 15, 2025",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&h=600&fit=crop",
    content: [
      "The design landscape continues to evolve at a rapid pace. As we move through 2025, several key trends are reshaping how brands communicate visually and interact with their audiences.",
      "Bold typography continues to dominate, with brands opting for oversized, condensed typefaces that command attention. The trend toward minimalism persists, but with a twist — designers are incorporating more texture, depth, and subtle animation to create richer experiences.",
      "AI-assisted design tools are becoming standard in creative workflows, enabling faster iteration and more personalized experiences. However, the human touch remains essential for strategic thinking and emotional resonance.",
      "Dark interfaces are here to stay, offering both aesthetic appeal and practical benefits like reduced eye strain. Paired with carefully chosen accent colors, dark themes create dramatic, premium-feeling experiences.",
    ],
  },
  "building-brand-identity": {
    title: "BUILDING A BRAND IDENTITY THAT LASTS",
    category: "Branding",
    date: "Feb 8, 2025",
    image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=1200&h=600&fit=crop",
    content: [
      "A lasting brand identity is built on strategy, not trends. While visual aesthetics matter, the foundation must be rooted in clear values, a defined audience, and a compelling narrative.",
      "Start with deep research into your market, competitors, and target audience. Understanding the landscape helps you find whitespace where your brand can genuinely differentiate itself.",
      "Consistency is the secret weapon of great brands. Every touchpoint — from your website to your social media to your packaging — should feel cohesive and intentional.",
      "Finally, build flexibility into your system. A great brand identity can adapt to new channels and contexts without losing its core essence.",
    ],
  },
  "web-performance-matters": {
    title: "WHY WEB PERFORMANCE MATTERS MORE THAN EVER",
    category: "Development",
    date: "Jan 28, 2025",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop",
    content: [
      "In a world of shrinking attention spans, web performance is no longer optional — it's a competitive advantage. Every millisecond of load time impacts user experience and business outcomes.",
      "Core Web Vitals have become a critical ranking factor for search engines. Sites that load slowly and respond sluggishly are penalized in search results, directly impacting visibility and traffic.",
      "Modern performance optimization goes beyond simple file compression. Progressive loading strategies, edge computing, and intelligent caching create experiences that feel instantaneous.",
      "Investing in performance is investing in accessibility. Fast, lightweight sites serve users across all devices and connection speeds, expanding your reach to truly global audiences.",
    ],
  },
};

const BlogPost = () => {
  const { slug } = useParams();
  const post = postsData[slug || ""] || postsData["design-trends-2025"];

  return (
    <main className="bg-background min-h-screen">
      <Navbar />
      <article className="pt-32 pb-24">
        <div className="max-w-[800px] mx-auto px-6 md:px-10">
          <Link to="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-12">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-xs text-primary font-heading tracking-wider">{post.category}</span>
            <span className="text-xs text-muted-foreground">{post.date}</span>
          </div>

          <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-8 leading-tight">{post.title}</h1>

          <div className="h-[300px] md:h-[400px] overflow-hidden mb-12">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>

          <div className="space-y-6">
            {post.content.map((paragraph, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed text-lg">{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
};

export default BlogPost;
