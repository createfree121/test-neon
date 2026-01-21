import { Clock, Zap, Gift, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const offers = [
  {
    badge: "POPULAR OPTION",
    title: "Basic Internet Plan",
    description: "Entry-level internet service suitable for light browsing and email usage.",
    discount: "Starting Plans",
    expiry: "Pricing varies by provider",
    highlight: true,
  },
  {
    badge: "BUNDLE OPTION",
    title: "Triple Play Package",
    description: "Combined internet, TV, and phone service bundle from various providers.",
    discount: "COMBINED VALUE",
    expiry: "Check availability",
    highlight: false,
  },
  {
    badge: "UPGRADE OPTION",
    title: "High-Speed Tier",
    description: "Faster speed tiers available for households with higher bandwidth needs.",
    discount: "ENHANCED",
    expiry: "Contact for details",
    highlight: false,
  },
];

export const OffersSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-card" />
      <div className="absolute inset-0 hero-mesh opacity-30" />
      
      {/* Info Banner */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-6">
            <Clock className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Current Service Information</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Service <span className="gradient-text text-glow">Options</span> Overview
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore different service tiers and features. We can help you understand which options may be suitable for your needs.
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <div
              key={offer.title}
              className={`floating-card rounded-2xl overflow-hidden ${
                offer.highlight 
                  ? "bg-gradient-to-b from-primary/10 to-card border-2 border-primary/50" 
                  : "bg-card border border-border/50"
              }`}
            >
              {/* Badge */}
              <div className={`px-4 py-2 text-center text-sm font-semibold ${
                offer.highlight 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-muted text-muted-foreground"
              }`}>
                {offer.badge}
              </div>

              <div className="p-6">
                {/* Offer Image */}
                {index === 0 && (
                  <div className="mb-4 -mx-6 -mt-6 overflow-hidden group">
                    <img 
                      src="/src/images/collection-laptops-with-earth-background.jpg" 
                      alt="Special internet offer" 
                      className="w-full h-32 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                )}
                {index === 1 && (
                  <div className="mb-4 -mx-6 -mt-6 overflow-hidden group">
                    <img 
                      src="/src/images/video-streaming-internet-conceptbusinesswoman-watching-online-movie-tv-series-modern-computer.jpg" 
                      alt="Bundle package offer" 
                      className="w-full h-32 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                )}
                {index === 2 && (
                  <div className="mb-4 -mx-6 -mt-6 overflow-hidden group">
                    <img 
                      src="/src/images/5g-communication-technology-internet-network.jpg" 
                      alt="Speed upgrade offer" 
                      className="w-full h-32 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                )}
                
                {/* Discount Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-bold mb-4">
                  <Gift className="h-4 w-4" />
                  {offer.discount}
                </div>

                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {offer.title}
                </h3>
                <p className="text-muted-foreground mb-6 text-sm">
                  {offer.description}
                </p>

                {/* Expiry */}
                <div className="flex items-center gap-2 text-sm text-secondary mb-6">
                  <Clock className="h-4 w-4" />
                  <span>{offer.expiry}</span>
                </div>

                {/* CTA */}
                <a href="tel:(833) 611-6404">
                  <Button 
                    variant={offer.highlight ? "neon" : "neon-outline"} 
                    className="w-full"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Call CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Have questions? Our team is here to help you understand your options.
          </p>
          <a href="tel:(833) 611-6404">
            <Button variant="cta" size="lg" className="gap-2">
              <Zap className="h-5 w-5" />
              Get Assistance: (833) 611-6404
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};
