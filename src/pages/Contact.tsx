import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Contact = () => {
  return (
    <main className="bg-background min-h-screen">
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h1 className="font-heading text-5xl md:text-8xl font-bold text-foreground mb-6">LET'S TALK</h1>
              <p className="text-muted-foreground text-lg mb-12 max-w-md">
                Ready to start your next project? Fill out the form and we'll get back to you within 24 hours.
              </p>

              <div className="space-y-8">
                <div>
                  <p className="text-xs text-muted-foreground tracking-widest uppercase mb-2">Email</p>
                  <p className="text-foreground">hello@nakula.studio</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground tracking-widest uppercase mb-2">Phone</p>
                  <p className="text-foreground">+1 (555) 000-0000</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground tracking-widest uppercase mb-2">Location</p>
                  <p className="text-foreground">San Francisco, CA</p>
                </div>
              </div>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="text-xs text-muted-foreground tracking-widest uppercase mb-2 block">Name</label>
                <input
                  type="text"
                  className="w-full bg-transparent border-b border-border py-4 text-foreground focus:border-primary outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground tracking-widest uppercase mb-2 block">Email</label>
                <input
                  type="email"
                  className="w-full bg-transparent border-b border-border py-4 text-foreground focus:border-primary outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground tracking-widest uppercase mb-2 block">Budget</label>
                <select className="w-full bg-transparent border-b border-border py-4 text-foreground focus:border-primary outline-none transition-colors">
                  <option value="" className="bg-background">Select budget range</option>
                  <option value="5k-10k" className="bg-background">$5,000 - $10,000</option>
                  <option value="10k-25k" className="bg-background">$10,000 - $25,000</option>
                  <option value="25k-50k" className="bg-background">$25,000 - $50,000</option>
                  <option value="50k+" className="bg-background">$50,000+</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground tracking-widest uppercase mb-2 block">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-transparent border-b border-border py-4 text-foreground focus:border-primary outline-none transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-5 font-heading text-lg tracking-wider hover:bg-primary/90 transition-colors mt-4"
              >
                SEND MESSAGE <ArrowUpRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default Contact;
