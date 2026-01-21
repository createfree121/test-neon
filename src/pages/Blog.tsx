import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, User, Tag } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    slug: "how-to-choose-the-right-internet-speed",
    title: "How to Choose the Right Internet Speed for Your Home",
    excerpt: "Not sure how much internet speed you really need? We break down the factors that matter most, from streaming habits to the number of devices in your home.",
    author: "Tech Team",
    date: "January 5, 2026",
    readTime: "5 min read",
    category: "Internet Tips",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop",
  },
  {
    id: 2,
    slug: "cable-tv-vs-streaming",
    title: "Cable TV vs Streaming: Which Is Right for You?",
    excerpt: "With so many entertainment options available, it can be hard to decide between traditional cable and streaming services. Here's our honest comparison.",
    author: "Entertainment Team",
    date: "January 3, 2026",
    readTime: "7 min read",
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&h=400&fit=crop",
  },
  {
    id: 3,
    slug: "improve-home-wifi-coverage",
    title: "5 Ways to Improve Your Home WiFi Coverage",
    excerpt: "Dead zones and slow connections? Learn practical tips to boost your WiFi signal and get better coverage throughout your entire home.",
    author: "Tech Team",
    date: "December 28, 2025",
    readTime: "6 min read",
    category: "WiFi Tips",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=400&fit=crop",
  },
  {
    id: 4,
    slug: "understanding-internet-bill",
    title: "Understanding Your Internet Bill: A Complete Guide",
    excerpt: "Confused by the charges on your internet bill? We explain common fees, what they mean, and how to spot charges you might be able to reduce.",
    author: "Consumer Team",
    date: "December 20, 2025",
    readTime: "8 min read",
    category: "Consumer Guides",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&h=400&fit=crop",
  },
  {
    id: 5,
    slug: "benefits-bundling-services",
    title: "The Benefits of Bundling Internet, TV, and Phone",
    excerpt: "Is bundling really worth it? We analyze the pros and cons of bundled services and help you determine if it makes sense for your household.",
    author: "Savings Team",
    date: "December 15, 2025",
    readTime: "5 min read",
    category: "Savings Tips",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=400&fit=crop",
  },
  {
    id: 6,
    slug: "remote-work-internet-requirements",
    title: "Working from Home: Internet Requirements You Need",
    excerpt: "Remote work demands reliable connectivity. Learn the minimum speeds, best practices, and tools to ensure your home office runs smoothly.",
    author: "Business Team",
    date: "December 10, 2025",
    readTime: "6 min read",
    category: "Remote Work",
    image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=800&h=400&fit=crop",
  },
];

const categories = [
  "All Posts",
  "Internet Tips",
  "Entertainment",
  "WiFi Tips",
  "Consumer Guides",
  "Savings Tips",
  "Remote Work",
];

const Blog = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 hero-mesh" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
              ConnectPro <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Expert insights, tips, and guides to help you make the most of your 
              internet and entertainment services.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All Posts" ? "neon" : "ghost"}
                size="sm"
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="floating-card bg-card rounded-2xl overflow-hidden border border-border/50 group"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  <span className="absolute bottom-4 left-4 bg-primary/90 text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h2 className="font-display text-xl font-semibold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {post.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Date & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                    <Link to={`/blog/${post.slug}`}>
                      <Button variant="ghost" size="sm" className="group/btn gap-1 text-primary hover:text-primary">
                        Read More
                        <ArrowRight className="h-3 w-3 transition-transform group-hover/btn:translate-x-1" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="neon-outline" size="lg">
              Load More Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">
              Stay Connected
            </h2>
            <p className="text-muted-foreground mb-6">
              Get the latest tips, deals, and industry insights delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-12 px-4 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
              />
              <Button variant="neon" className="h-12">
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              No spam, unsubscribe anytime. See our Privacy Policy.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
