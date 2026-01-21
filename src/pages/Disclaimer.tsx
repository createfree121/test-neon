import { Layout } from "@/components/layout/Layout";

const Disclaimer = () => {
  return (
    <Layout>
      {/* Hero Section with Gradient */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-background to-background" />
        <div className="absolute inset-0 hero-mesh opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Disclaimer</span>
            </h1>
            <p className="text-muted-foreground text-lg mb-6">
              Last Updated: January 9, 2026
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
              <section className="bg-gradient-to-br from-primary/10 via-purple-500/10 to-pink-500/10 border border-primary/30 rounded-2xl p-6 shadow-lg">
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  Important Notice: Independent Third-Party Assistance Platform
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  NeonSignal is an <strong className="text-foreground">independent third-party service assistance startup</strong>, launched in 2026, and is <strong className="text-foreground">NOT</strong> a service provider, cable company, internet service provider (ISP), or streaming service. We are not affiliated with, endorsed by, or sponsored by any cable, internet, or streaming service provider. We do not sell internet, cable, or streaming plans. We provide guidance and assistance services only, for which we charge separate service fees. All trademarks belong to their respective owners.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Nature of Our Services
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  NeonSignal provides assistance, guidance, consultation, and support services to help consumers understand and navigate cable, internet, and streaming service options. We do not deliver telecommunications or streaming services. All actual services are provided by independent service providers with whom you establish direct service agreements and billing relationships. Our assistance fees are separate from and in addition to any provider charges.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  No Provider Authorization or Affiliation
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We are not an authorized representative, agent, dealer, or partner of any cable, internet, or streaming service provider. Any references to provider names, services, or features on our website are for informational and educational purposes only. Such references do not indicate affiliation, partnership, endorsement, authorization, or sponsorship by those providers.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Information Accuracy
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  While we strive to provide helpful and accurate information, service availability, pricing, features, speeds, and promotional offers are determined solely by service providers and may change without notice. Information on our website is for general guidance purposes only. We make no guarantees, warranties, or representations about the accuracy, completeness, or currency of any information. Always verify all details directly with service providers before making decisions.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Speed and Performance Claims
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Any references to internet speeds or service performance reflect information from service providers and represent maximum potential speeds under optimal conditions. Actual speeds and performance vary widely based on numerous factors outside our control. We make no guarantees about speeds, performance, or service quality. Contact providers directly for accurate speed and performance information for your specific location and circumstances.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Trademark Notice
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  All trademarks, service marks, trade names, logos, and company names referenced on this website are the property of their respective owners. Use of any trademark on this website is for descriptive and educational purposes only and does not imply endorsement, affiliation, sponsorship, or authorization by the trademark owner. We have no relationship with trademark owners unless explicitly stated otherwise.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  No Provider Guarantees
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We make no guarantees, warranties, or representations regarding: service provider availability, service quality, installation timeframes, pricing, promotional offer eligibility, billing practices, technical support quality, or any other aspect of provider-delivered services. Provider services are governed by the provider's own terms, conditions, and policies. We have no control over provider services or operations.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Limitation of Liability
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  To the fullest extent permitted by law, NeonSignal shall not be liable for any damages, losses, or expenses arising from: use of our assistance services, reliance on information provided, services obtained from providers, provider service failures, billing issues, technical problems, or any other matters related to provider services. Our liability is limited to the assistance fees you paid to NeonSignal. We are not responsible for provider actions, omissions, billing, or service quality.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Third-Party Relationships
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our website may reference or link to third-party service providers. These references and links are for informational purposes only and do not indicate endorsement, partnership, or responsibility for provider services, terms, or practices. We have no control over provider operations and are not responsible for their content, services, billing, or support.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Contact Information
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have questions about this disclaimer, please contact us at:
                </p>
                <div className="bg-card rounded-lg p-4 mt-4 border border-border">
                  <p className="text-foreground">NeonSignal Legal Team</p>
                  <p className="text-muted-foreground">Email: legal@neonsignal.com</p>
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

export default Disclaimer;
