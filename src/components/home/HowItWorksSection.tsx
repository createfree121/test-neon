import { Search, BarChart3, Plug, CheckCircle, ArrowRight,Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Inquire",
    description: "Share your location and service needs with us. We'll help you understand what options may be available in your area.",
  },
  {
    number: "02",
    icon: BarChart3,
    title: "Learn",
    description: "We provide information about different service types, features, and considerations to help you make informed decisions.",
  },
  {
    number: "03",
    icon: Plug,
    title: "Get Guidance",
    description: "Receive personalized assistance and support as you navigate your connectivity options. We're here to help answer your questions.",
  },
];

export const HowItWorksSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            How Our <span className="gradient-text">Assistance</span> Works
          </h2>
          <p className="text-lg text-muted-foreground">
            Getting guidance is simple. We've designed a straightforward process to help you 
            understand your options in just three easy steps.
          </p>
          
          {/* Process illustration image */}
          <div className="mt-8 max-w-2xl mx-auto">
            <div className="rounded-xl overflow-hidden border border-border/30 shadow-lg group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop" 
                alt="Team collaboration and process" 
                className="w-full h-auto object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-110"
              />
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-primary/50 via-primary to-primary/50" />

          {steps.map((step, index) => (
            <div key={step.title} className="relative text-center group">
              {/* Step Number */}
              <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-card border-2 border-primary/50 mb-6 group-hover:border-primary transition-colors group-hover:shadow-glow">
                <step.icon className="h-8 w-8 text-primary" />
                <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                  {index + 1}
                </span>
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground max-w-sm mx-auto">
                {step.description}
              </p>

              {/* Arrow (except last) */}
              {index < steps.length - 1 && (
                <ArrowRight className="hidden md:block absolute top-24 -right-4 h-6 w-6 text-primary/50" />
              )}
            </div>
          ))}
        </div>

        {/* Success Message */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-xl glass border border-primary/30">
            <CheckCircle className="h-6 w-6 text-green-500" />
            <span className="text-foreground font-medium">Our team typically responds within 24 hours</span>
          </div>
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
