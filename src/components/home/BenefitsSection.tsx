import { Shield, Users, Clock, Award, Headphones, DollarSign, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  {
    icon: Shield,
    title: "Independent Guidance",
    description: "We provide unbiased assistance to help you navigate cable, internet, and streaming options without being tied to any specific provider.",
  },
  {
    icon: Users,
    title: "Expert Support Team",
    description: "Our knowledgeable team assists you with understanding provider options, comparing features, and making informed decisions.",
  },
  {
    icon: Clock,
    title: "Quick Assistance",
    description: "Get help when you need it. Our team provides prompt guidance to facilitate your service setup and configuration.",
  },
  {
    icon: Award,
    title: "Educational Resources",
    description: "Access helpful information about different service types, plan features, and what to expect during the setup process.",
  },
  {
    icon: Headphones,
    title: "Ongoing Support",
    description: "Our support team is available to assist you with questions, troubleshooting guidance, and understanding your options.",
  },
  {
    icon: DollarSign,
    title: "Transparent Service Fees",
    description: "Clear information about our assistance fees upfront. Our charges are separate from provider billing.",
  },
];

export const BenefitsSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-card" />
      <div className="absolute inset-0 hero-mesh opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Why Choose <span className="gradient-text">NeonSignal</span>?
          </h2>
          <p className="text-lg text-muted-foreground">
            As an independent third-party assistance platform, we provide expert guidance to help you 
            navigate cable, internet, and streaming service options in your area.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="floating-card bg-background/50 glass rounded-xl p-6 border border-border/50 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors group-hover:shadow-glow">
                <benefit.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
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
