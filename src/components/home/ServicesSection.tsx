import { Wifi, Tv, Package, Building2, ArrowRight,Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Wifi,
    title: "Internet Setup Assistance",
    description: "Let us guide you through selecting and setting up internet service from providers like Xfinity®, Spectrum®, AT&T®, and others in your area.",
    features: ["Provider comparison help", "Plan feature guidance", "Setup support", "Troubleshooting tips"],
    link: "/services#internet",
    color: "primary",
  },
  {
    icon: Tv,
    title: "Cable TV Guidance",
    description: "Get assistance understanding cable TV options, channel lineups, and equipment from providers like DirecTV®, DISH®, and local cable companies.",
    features: ["Channel package info", "Equipment guidance", "DVR setup help", "Streaming alternatives"],
    link: "/services#cable",
    color: "secondary",
  },
  {
    icon: Package,
    title: "Streaming Support",
    description: "Navigate the world of streaming services and understand how to integrate them with your home entertainment setup.",
    features: ["Service comparisons", "Device compatibility", "App setup assistance", "Content discovery"],
    link: "/services#streaming",
    color: "primary",
  },
  {
    icon: Building2,
    title: "Complete Setup Help",
    description: "Comprehensive assistance for setting up all your home connectivity needs, from initial consultation through configuration.",
    features: ["Personalized guidance", "Multi-service setup", "Network optimization", "Ongoing support"],
    link: "/services#setup",
    color: "secondary",
  },
];

export const ServicesSection = () => {
  return (
    <section className="py-20 relative overflow-hidden" id="services-overview">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Assistance <span className="gradient-text">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We provide expert guidance to help you understand and navigate connectivity options 
            from various providers. Our assistance covers cable, internet, and streaming services.
          </p>
          
          {/* Services showcase image */}
          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden border border-border/30 group cursor-pointer relative">
              <img 
                src="/src/images/digital-composite-image-businessman-with-wifi-symbols.jpg" 
                alt="High-speed internet and connectivity" 
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/60 pointer-events-none" />
            </div>
            <div className="rounded-xl overflow-hidden border border-border/30 group cursor-pointer relative">
              <img 
                src="/src/images/streaming-service-with-interactive-content-discovery-personalized-recommendations.jpg" 
                alt="Home entertainment and TV services" 
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/60 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="floating-card group bg-card rounded-2xl p-8 border border-border/50 hover:border-primary/50 transition-all duration-500"
            >
              {/* Icon & Title */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:shadow-glow ${
                    service.color === "primary" ? "bg-primary/10 group-hover:bg-primary/20" : "bg-secondary/10 group-hover:bg-secondary/20"
                  }`}>
                    <service.icon className={`h-7 w-7 ${service.color === "primary" ? "text-primary" : "text-secondary"}`} />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="text-muted-foreground mb-6">
                {service.description}
              </p>

              {/* Features */}
              <ul className="grid grid-cols-2 gap-3 mb-8">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      service.color === "primary" ? "bg-primary" : "bg-secondary"
                    }`} />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a href="tel:(833) 611-6404">
                <Button 
                  variant={service.color === "primary" ? "neon-outline" : "outline"}
                  className="w-full group/btn"
                >
                  Request Assistance
                  <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </a>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Link to="/services">
            <Button variant="cta" size="lg">
              Learn More About Our Services
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>

        {/* Call CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Have questions? Our team is here to provide guidance and support.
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
