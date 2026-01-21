import { useState } from "react";
import { Phone, MapPin, Zap, Shield, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";

export const HeroSection = () => {
  const [zipCode, setZipCode] = useState("");

  const handleCheckAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    if (zipCode.length === 5) {
      // Navigate to contact with zip code
      window.location.href = `/contact?zip=${zipCode}`;
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/src/images/collection-laptops-with-earth-background.jpg" 
          alt="Modern home entertainment and internet connectivity" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/90" />
      </div>
      
      {/* Background Effects */}
      <div className="absolute inset-0 hero-mesh" />
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Floating Orbs */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-secondary/15 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="max-w-2xl">
            

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-8 animate-fade-in">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">
                Expert Assistance Available
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-slide-up">
              Get Assistance With
              <span className="block gradient-text text-glow">
                Cable & Internet
              </span>
              Service Setup
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-muted-foreground mb-8 animate-slide-up delay-100">
              Let our expert team guide you through selecting and setting up cable, internet, and streaming services. We provide personalized assistance to help you navigate provider options in your area.
            </p>

            {/* ZIP Code Form */}
            <form onSubmit={handleCheckAvailability} className="mb-8 animate-slide-up delay-200">
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="tel:(833) 611-6404">
                  <Button type="button" variant="neon" size="xl" className="whitespace-nowrap">
                    Get Call Now 
                  </Button>
                </a>
                <Link to="/services">
                  <Button variant="neon-outline" size="xl" className="whitespace-nowrap">
                    Learn About Our Services
                  </Button>
                </Link>
              </div>
            </form>

            
          </div>

          {/* Hero Visual */}
          <div className="hidden lg:block relative">
            <div className="relative animate-float">
              {/* Main Card */}
              <div className="floating-card glass rounded-2xl p-8 border-glow">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground">Expert Guidance</h3>
                    <p className="text-sm text-muted-foreground">Personalized Assistance</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Response Time</span>
                    <span className="text-foreground font-semibold">Under 5 min</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-[95%] bg-gradient-to-r from-primary to-secondary rounded-full shadow-glow" />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Service Fee</span>
                    <div className="text-right">
                      <span className="text-3xl font-display font-bold text-primary text-glow">Varies</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 floating-card glass rounded-xl p-4 animate-float" style={{ animationDelay: "0.5s" }}>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm font-medium text-foreground">Support Available</span>
                </div>
              </div>

              <div className="absolute -bottom-12 -left-4 floating-card glass rounded-xl p-4 animate-float" style={{ animationDelay: "1s" }}>
                <div className="text-center">
                  <div className="text-2xl font-display font-bold text-secondary">24/7</div>
                  <div className="text-xs text-muted-foreground">Help Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
