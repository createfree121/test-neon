import { Phone, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export const CTASection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-card to-secondary/10" />
      <div className="absolute inset-0 hero-mesh" />
      
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-secondary/15 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Add representative image */}
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="hidden lg:block">
              <div className="rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl group cursor-pointer transition-all duration-300 hover:border-primary hover:shadow-primary/50 relative">
                <img 
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=600&fit=crop" 
                  alt="Customer support representative" 
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/50 pointer-events-none" />
              </div>
            </div>
            
            <div className="text-center lg:text-left">
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-6 animate-pulse-glow">
                <Zap className="h-8 w-8 text-primary" />
              </div>

              {/* Headline */}
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Need <span className="gradient-text text-glow">Assistance</span>?
              </h2>

              {/* Subtext */}
              <p className="text-lg text-muted-foreground mb-10">
                Our team provides expert guidance to help you understand and navigate cable, internet, 
                and streaming service options. Let us assist you today.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4">
                <a href="tel:(833) 611-6404">
                  <Button variant="neon" size="xl" className="gap-2 min-w-[280px]">
                    <Phone className="h-5 w-5" />
                    Get Assistance: (833) 611-6404
                  </Button>
                </a>
                <Link to="/contact">
                  <Button variant="neon-outline" size="xl" className="gap-2 min-w-[280px]">
                    Contact Support
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              </div>

              {/* Trust Text */}
              <p className="text-sm text-muted-foreground mt-8">
                Independent assistance • Service fees apply • Support available
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
