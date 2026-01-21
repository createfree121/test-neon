import { Layout } from "@/components/layout/Layout";

const AdvertisingDisclosure = () => {
  return (
    <Layout>
      {/* Hero Section with Gradient */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-background to-background" />
        <div className="absolute inset-0 hero-mesh opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Advertising</span> Disclosure
            </h1>
            <p className="text-muted-foreground text-lg mb-6">
              Last Updated: January 1, 2026
            </p>
            <div className="h-1 w-24 bg-gradient-to-r from-primary via-purple-500 to-pink-500 rounded-full mx-auto" />
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">

            <div className="prose prose-invert max-w-none space-y-8">
              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Our Commitment to Transparency
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  At NeonSignal, we believe in complete transparency about how our business operates. As an independent third-party service assistance provider, this disclosure explains our business model and how we generate revenue while providing you with guidance and support services.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  How We Make Money
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  NeonSignal generates revenue by charging service fees for the assistance and guidance we provide. Our revenue comes from:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li><strong className="text-foreground">Service Fees:</strong> We charge fees for our consultation, guidance, and assistance services.</li>
                  <li><strong className="text-foreground">Support Packages:</strong> We offer various support packages for different levels of assistance.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Does This Affect What You Pay?
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  No. The compensation we receive does not increase the price you pay for services. You receive the same rates—and often exclusive promotional rates—as if you went directly to the provider. Our compensation comes from the provider, not from you.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Does This Affect Our Recommendations?
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  While we do receive varying compensation from different providers, we strive to provide unbiased recommendations based on your stated needs, location, and preferences. Our goal is to help you find the best service for your situation, which builds long-term trust and benefits our business through positive referrals and repeat customers.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  How Providers Are Featured
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  The order in which providers appear on our website may be influenced by compensation, but we also consider factors like service availability in your area, customer reviews, plan features, and pricing competitiveness. We clearly mark sponsored or promoted content where applicable.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Our Independence
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  NeonSignal operates independently and is not owned by, affiliated with, authorized by, or endorsed by any internet, cable, or streaming service provider. We do not represent any provider. Our role is limited to providing informational support and assistance.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Questions?
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have any questions about our advertising practices or business relationships, please contact us at:
                </p>
                <div className="bg-card rounded-lg p-4 mt-4 border border-border">
                  <p className="text-foreground">NeonSignal Compliance Team</p>
                  <p className="text-muted-foreground">Email: disclosure@neonsignal.com</p>
                  <p className="text-muted-foreground">Phone: (833) 611-6404</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AdvertisingDisclosure;
