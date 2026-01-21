import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Wifi, Tv, Package, Building2, Phone, ArrowRight, Check, 
  Zap, Download, Upload, Users, Monitor, Gamepad2, Home, Briefcase 
} from "lucide-react";

const internetPlans = [
  {
    name: "Essential",
    speed: "100 Mbps",
    features: ["100 Mbps download", "10 Mbps upload", "Standard WiFi router", "Email support"],
    bestFor: "Light browsing & email",
    icon: Wifi,
  },
  {
    name: "Performance",
    speed: "300 Mbps",
    features: ["300 Mbps download", "30 Mbps upload", "Advanced WiFi 6 router", "Unlimited data", "24/7 support"],
    bestFor: "Streaming & remote work",
    popular: true,
    icon: Download,
  },
  {
    name: "Ultra",
    speed: "1 Gbps",
    features: ["1000 Mbps download", "100 Mbps upload", "Premium WiFi 6E router", "Unlimited data", "Priority support", "Static IP option"],
    bestFor: "Gaming & large households",
    icon: Zap,
  },
];

const cablePlans = [
  {
    name: "Basic TV",
    channels: "75+",
    features: ["75+ channels", "Local networks", "Basic DVR", "Streaming app access"],
    bestFor: "Essential entertainment",
    icon: Tv,
  },
  {
    name: "Premium TV",
    channels: "200+",
    features: ["200+ channels", "Premium networks", "Advanced DVR (500 hrs)", "4K content", "Multi-room viewing"],
    bestFor: "Movie & sports fans",
    popular: true,
    icon: Monitor,
  },
  {
    name: "Ultimate TV",
    channels: "300+",
    features: ["300+ channels", "All premium networks", "Unlimited DVR", "4K & HDR content", "5 room coverage", "Exclusive content"],
    bestFor: "Complete entertainment",
    icon: Gamepad2,
  },
];

const bundles = [
  {
    name: "Home Starter",
    includes: "Internet + TV",
    features: ["100 Mbps internet", "75+ TV channels", "Basic DVR", "WiFi router included"],
    icon: Home,
  },
  {
    name: "Family Value",
    includes: "Internet + TV + Phone",
    features: ["300 Mbps internet", "200+ TV channels", "Unlimited calling", "Advanced DVR", "Premium router"],
    popular: true,
    icon: Users,
  },
  {
    name: "Ultimate Bundle",
    includes: "Fiber + Premium TV + Phone",
    features: ["1 Gbps fiber internet", "300+ channels", "All premiums", "Unlimited calling", "Smart home features"],
    icon: Package,
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/src/images/collection-laptops-with-earth-background.jpg" 
            alt="Technology and connectivity" 
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="absolute inset-0 hero-mesh" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            {/* Independent Service Disclosure */}
            <div className="mb-8 p-4 rounded-lg glass border border-primary/30 inline-block">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Disclaimer:</strong> NeonSignal is an independent third-party service assistance provider. We are not affiliated with, authorized by, or endorsed by any internet, broadband, or cable TV service provider. The information below is for educational purposes only.
              </p>
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Service <span className="gradient-text">Information</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Learn about different service types and options. Our team can help you understand 
              these options and provide guidance for your connectivity needs.
            </p>
          </div>
        </div>
      </section>

      {/* Internet Plans */}
      <section id="internet" className="py-16 bg-card scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/20 mb-4">
              <Wifi className="h-7 w-7 text-primary" />
            </div>
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Internet Plan Types
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              Below are examples of common internet plan tiers available from various providers. 
              Actual pricing and availability vary by location and provider.
            </p>
            {/* Internet showcase images */}
            <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto">
              <div className="rounded-lg overflow-hidden border border-border/30 group cursor-pointer">
                <img 
                  src="/src/images/close-up-laptop-with-spotify-app.jpg" 
                  alt="Fast internet for work" 
                  className="w-full h-32 object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                />
              </div>
              <div className="rounded-lg overflow-hidden border border-border/30 group cursor-pointer">
                <img 
                  src="/src/images/digital-composite-image-businessman-with-wifi-symbols.jpg" 
                  alt="Internet connectivity" 
                  className="w-full h-32 object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                />
              </div>
              <div className="rounded-lg overflow-hidden border border-border/30 group cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&h=200&fit=crop" 
                  alt="Gaming and streaming" 
                  className="w-full h-32 object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {internetPlans.map((plan) => (
              <div
                key={plan.name}
                className={`floating-card rounded-2xl p-6 border flex flex-col h-full ${
                  plan.popular 
                    ? "bg-gradient-to-b from-primary/10 to-card border-primary/50" 
                    : "bg-background border-border/50"
                }`}
              >
                {plan.popular && (
                  <div className="text-center -mt-6 mb-4">
                    <span className="bg-primary text-primary-foreground text-sm font-semibold px-4 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <plan.icon className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h3 className="font-display text-xl font-semibold text-foreground">{plan.name}</h3>
                  <div className="text-3xl font-display font-bold gradient-text mt-2">{plan.speed}</div>
                </div>
                <p className="text-sm text-muted-foreground text-center mb-6">
                  Best for: {plan.bestFor}
                </p>
                <ul className="space-y-3 mb-6 min-h-[180px]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <a href="tel:(833) 611-6404">
                    <Button variant={plan.popular ? "neon" : "neon-outline"} className="w-full">
                      Get Started
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cable TV Plans */}
      <section id="cable" className="py-16 scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-secondary/20 mb-4">
              <Tv className="h-7 w-7 text-secondary" />
            </div>
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Cable TV Packages
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              Entertainment for the whole family. Access hundreds of channels, 
              premium networks, and on-demand content.
            </p>
            {/* TV showcase images */}
            <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
              <div className="rounded-lg overflow-hidden border border-border/30 group cursor-pointer">
                <img 
                  src="/src/images/visual-user-navigating-streaming-services-app-smart-tv-device.jpg" 
                  alt="Home entertainment system" 
                  className="w-full h-40 object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                />
              </div>
              <div className="rounded-lg overflow-hidden border border-border/30 group cursor-pointer">
                <img 
                  src="/src/images/streaming-service-with-interactive-content-discovery-personalized-recommendations.jpg" 
                  alt="Family watching TV" 
                  className="w-full h-40 object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {cablePlans.map((plan) => (
              <div
                key={plan.name}
                className={`floating-card rounded-2xl p-6 border flex flex-col h-full ${
                  plan.popular 
                    ? "bg-gradient-to-b from-secondary/10 to-card border-secondary/50" 
                    : "bg-card border-border/50"
                }`}
              >
                {plan.popular && (
                  <div className="text-center -mt-6 mb-4">
                    <span className="bg-secondary text-secondary-foreground text-sm font-semibold px-4 py-1 rounded-full">
                      Best Value
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <plan.icon className="h-10 w-10 text-secondary mx-auto mb-3" />
                  <h3 className="font-display text-xl font-semibold text-foreground">{plan.name}</h3>
                  <div className="text-3xl font-display font-bold text-secondary mt-2">{plan.channels} Channels</div>
                </div>
                <p className="text-sm text-muted-foreground text-center mb-6">
                  Best for: {plan.bestFor}
                </p>
                <ul className="space-y-3 mb-6 min-h-[140px]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-secondary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <a href="tel:(833) 611-6404">
                    <Button variant={plan.popular ? "secondary" : "outline"} className="w-full">
                      Get Started
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bundle Deals */}
      <section id="bundles" className="py-16 bg-card scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/20 mb-4">
              <Package className="h-7 w-7 text-primary" />
            </div>
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Bundle & Save
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Combine services for maximum savings. One bill, one support team, 
              and exclusive bundle perks.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {bundles.map((bundle) => (
              <div
                key={bundle.name}
                className={`floating-card rounded-2xl p-6 border flex flex-col h-full ${
                  bundle.popular 
                    ? "bg-gradient-to-b from-primary/10 to-card border-primary/50" 
                    : "bg-background border-border/50"
                }`}
              >
                {bundle.popular && (
                  <div className="text-center -mt-6 mb-4">
                    <span className="bg-primary text-primary-foreground text-sm font-semibold px-4 py-1 rounded-full">
                      Best Seller
                    </span>
                  </div>
                )}
                <div className="text-center mb-4">
                  <bundle.icon className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h3 className="font-display text-xl font-semibold text-foreground">{bundle.name}</h3>
                  <p className="text-sm text-muted-foreground">{bundle.includes}</p>
                </div>
                <ul className="space-y-3 mb-6 min-h-[140px]">
                  {bundle.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-3 mt-auto">
                  <a href="tel:(833) 611-6404" className="flex-1">
                    <Button variant={bundle.popular ? "neon" : "neon-outline"} className="w-full">
                      Get This Bundle
                    </Button>
                  </a>
                  
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Solutions */}
      <section id="business" className="py-16 scroll-mt-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/20 mb-6">
                <Building2 className="h-7 w-7 text-primary" />
              </div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                Business Solutions
              </h2>
              <p className="text-muted-foreground mb-6">
                Enterprise-grade connectivity designed for businesses of all sizes. 
                Dedicated bandwidth, priority support, and guaranteed uptime to keep 
                your business running smoothly.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Dedicated fiber connections up to 10 Gbps",
                  "99.9% uptime SLA guarantee",
                  "24/7 dedicated business support",
                  "Static IP addresses included",
                  "Scalable solutions as you grow",
                  "Professional installation and setup",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-muted-foreground">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link to="/contact">
                <Button variant="cta" size="lg" className="gap-2">
                  Get a Business Quote
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="floating-card glass rounded-2xl p-8 border-glow">
              <h3 className="font-display text-xl font-semibold text-foreground mb-6">
                Business Plans Available
              </h3>
              <p className="text-muted-foreground text-center mb-6">
                Custom solutions available for enterprises of all sizes. Contact us for personalized pricing.
              </p>
              <a href="tel:(833) 611-6404">
                <Button variant="neon" className="w-full gap-2">
                  <Phone className="h-5 w-5" />
                  Call for Business Pricing
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground mb-4">
            Not Sure Which Plan Is Right for You?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Our experts can help you find the perfect combination based on your 
            needs, budget, and location. No pressure, just honest guidance.
          </p>
          <a href="tel:(833) 611-6404">
            <Button variant="cta" size="lg" className="gap-2">
              <Phone className="h-5 w-5" />
              Speak with an Expert: (833) 611-6404
            </Button>
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
