import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield, Users, Target, Award, Heart, Phone, ArrowRight, CheckCircle } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Customer First",
    description: "Your needs always come first. We listen, understand, and deliver solutions that truly work for you.",
  },
  {
    icon: Shield,
    title: "Honesty & Transparency",
    description: "No hidden agendas. We clearly disclose our relationships with providers and any compensation we receive.",
  },
  {
    icon: Target,
    title: "Expert Guidance",
    description: "Our team has deep knowledge of the telecom industry. We help you navigate options with confidence.",
  },
  {
    icon: Award,
    title: "Quality Information",
    description: "We provide accurate, up-to-date information about service options to help you make informed decisions.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 hero-mesh" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
              About <span className="gradient-text">NeonSignal</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              We're an independent third-party service assistance provider, dedicated to helping 
              you understand and navigate internet, cable, and streaming service options.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-6">
                Who We Are
              </h2>
              <p className="text-muted-foreground mb-4">
                NeonSignal is an independent third-party service assistance provider offering general 
                guidance and customer support related to internet, broadband, Wi-Fi, and cable TV services. 
                We help users understand service options, troubleshoot common connectivity issues, and 
                receive general assistance related to their existing internet or cable services.
              </p>
              <p className="text-muted-foreground mb-6">
                Our role is limited to providing informational support and service guidance. We do not 
                provide internet or cable services directly, and we are not an internet service provider (ISP).
              </p>
              <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Important Disclosure:</strong> NeonSignal is an independent 
                  third-party service assistance provider. We are not affiliated with, authorized by, or endorsed 
                  by any internet, broadband, or cable TV service provider. We charge a separate service fee for 
                  our guidance and support services.
                </p>
              </div>
            </div>
            <div className="relative">
              {/* Team image */}
              <div className="rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl mb-6 group cursor-pointer transition-all duration-300 hover:border-primary hover:shadow-primary/50">
                <img 
                  src="/src/images/person-showcasing-their-home-through-smartphone.jpg" 
                  alt="ConnectPro team" 
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              
              <div className="floating-card glass rounded-2xl p-8 border-glow">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4">
                    <div className="text-3xl font-display font-bold gradient-text mb-2">10+</div>
                    <p className="text-sm text-muted-foreground">Years Experience</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-3xl font-display font-bold gradient-text mb-2">50K+</div>
                    <p className="text-sm text-muted-foreground">Happy Customers</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-3xl font-display font-bold gradient-text mb-2">50</div>
                    <p className="text-sm text-muted-foreground">States Covered</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-3xl font-display font-bold gradient-text mb-2">24/7</div>
                    <p className="text-sm text-muted-foreground">Expert Support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-6">
              <Target className="h-8 w-8 text-primary" />
            </div>
            <h2 className="font-display text-3xl font-bold text-foreground mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-muted-foreground">
              To simplify the process of finding and connecting to reliable internet and TV services. 
              We believe everyone deserves honest guidance, competitive pricing, and hassle-free 
              installation—that's what we deliver, every single time.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl font-bold text-foreground text-center mb-12">
            Our <span className="gradient-text">Values</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="floating-card bg-background/50 glass rounded-xl p-6 text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-4">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do NOT Do */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-foreground text-center mb-6">
              What We Do <span className="text-destructive">NOT</span> Do
            </h2>
            <p className="text-muted-foreground text-center mb-8">
              To maintain transparency and avoid confusion, please understand the following:
            </p>
            <div className="bg-card rounded-xl p-6 border border-border/50">
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2" />
                  We are NOT an Internet Service Provider (ISP)
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2" />
                  We do NOT provide official customer support for any brand
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2" />
                  We do NOT sell internet or cable subscriptions directly
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2" />
                  We do NOT claim authorization or endorsement from service providers
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2" />
                  We are NOT affiliated with any telecom, cable, or streaming company
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Legal Disclosure */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-foreground text-center mb-6">
              Important Disclosures
            </h2>
            <div className="bg-muted/30 rounded-xl p-6 border border-border/50 text-sm text-muted-foreground space-y-4">
              <p>
                <strong className="text-foreground">Independent Service Provider Status:</strong> NeonSignal 
                operates as an independent third-party service assistance provider and is not owned by, affiliated with, 
                or endorsed by any telecommunications service provider. We are a separate 
                business entity that provides guidance and support services.
              </p>
              <p>
                <strong className="text-foreground">Service Fees:</strong> NeonSignal charges a separate 
                service fee for our assistance and guidance services. This fee is independent of and in 
                addition to any charges from internet, cable, or streaming service providers.
              </p>
              <p>
                <strong className="text-foreground">Trademark Notice:</strong> All trademarks, 
                service marks, and company names mentioned on this website are the property of 
                their respective owners. Use of these marks does not imply endorsement or 
                affiliation unless explicitly stated.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground mb-4">
            Ready to Find Your Perfect Plan?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Our experts are here to help you navigate your options and find the best 
            deal for your home or business.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:(833) 611-6404">
              <Button variant="neon" size="lg" className="gap-2">
                <Phone className="h-5 w-5" />
                Call (833) 611-6404
              </Button>
            </a>
            <Link to="/contact">
              <Button variant="neon-outline" size="lg" className="gap-2">
                Contact Us
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
