import { Layout } from "@/components/layout/Layout";

const Terms = () => {
  return (
    <Layout>
      {/* Hero Section with Gradient */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-background to-background" />
        <div className="absolute inset-0 hero-mesh opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Terms</span> & Conditions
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
            
            {/* Independent Service Disclosure */}
            <div className="bg-gradient-to-br from-primary/10 via-purple-500/10 to-pink-500/10 border border-primary/30 rounded-2xl p-6 mb-8 shadow-lg">
              <p className="text-foreground font-semibold mb-2">
                Independent Service Notice:
              </p>
              <p className="text-muted-foreground leading-relaxed">
                NeonSignal is an independent third-party service assistance startup, launched in 2026, and is not affiliated with, endorsed by, or sponsored by any cable, internet, or streaming service provider. We do not sell services—we provide assistance only.
              </p>
            </div>

            <div className="prose prose-invert max-w-none space-y-8">
              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  1. Acceptance of Terms
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using the NeonSignal website and assistance services, you agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use our services. We reserve the right to modify these terms at any time, and your continued use constitutes acceptance of any modifications.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  2. Service Description and Nature of Business
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  NeonSignal is an independent third-party assistance platform. We provide the following services:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Expert guidance and consultation regarding cable, internet, and streaming services</li>
                  <li>Assistance with understanding provider options and plan features</li>
                  <li>Setup and configuration support</li>
                  <li>Troubleshooting guidance for connectivity issues</li>
                  <li>Educational resources about telecommunications services</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  <strong className="text-foreground">We are NOT:</strong> An internet service provider (ISP), a cable company, a streaming service, an authorized representative of any provider, affiliated with or endorsed by any service provider, or sellers of internet, cable, or streaming plans.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  All actual services (internet, cable TV, streaming subscriptions) are delivered by the respective service providers. Service agreements, terms, and billing are directly between you and those providers. NeonSignal charges a separate assistance fee for our guidance services.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  3. Service Fees and Provider Charges
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  NeonSignal charges service fees for the assistance we provide. These fees are completely separate from any charges you may receive from internet, cable, or streaming service providers. You are responsible for all provider fees including monthly subscriptions, installation, equipment rental, activation, and any other charges assessed by providers. Our assistance fees do not include, cover, or replace any provider charges.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  4. No Guarantees About Provider Services
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We strive to provide accurate information about available services, but we make no guarantees, warranties, or representations about provider services, availability, pricing, speeds, service quality, or promotional offers. Service availability, pricing, and promotional offers are subject to change by providers without notice. We are not responsible for provider service quality, outages, billing errors, or any issues with provider-delivered services. Always confirm all terms directly with the provider before subscribing.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  5. Refund Policy
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Refund requests for NeonSignal assistance fees may be submitted within 7 to 15 days of service purchase, depending on the type of assistance provided. Please review our complete Refund Policy page for full eligibility details. Our refund policy applies ONLY to NeonSignal's assistance fees and does not apply to any provider charges. For provider refunds, you must contact the provider directly.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  6. User Responsibilities
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  When using our services, you agree to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Provide accurate and complete information</li>
                  <li>Not misrepresent your identity or affiliation</li>
                  <li>Not use our services for any unlawful purpose</li>
                  <li>Not interfere with the proper functioning of our website</li>
                  <li>Comply with all applicable laws and regulations</li>
                  <li>Understand that you are responsible for all interactions and agreements with service providers</li>
                  <li>Contact providers directly for service cancellations, technical support, or billing disputes</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  7. Limitation of Liability
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  To the fullest extent permitted by law, NeonSignal shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our assistance services or from any provider services. We are not liable for provider service failures, billing errors, technical issues, or any other matters under the control of service providers. Our total liability shall not exceed the assistance fees paid by you to NeonSignal during the twelve months preceding the claim.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  8. Intellectual Property and Trademarks
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  All content on this website, including text, graphics, and software, is the property of NeonSignal or our licensors and is protected by intellectual property laws. Any provider names, logos, or trademarks referenced on our site are the property of their respective owners. Reference to provider trademarks does not indicate affiliation, endorsement, sponsorship, or authorization from those providers.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  9. Disclaimer of Warranties
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our assistance services are provided "as is" without warranties of any kind. We do not warrant that our services will meet your expectations, that the information we provide is error-free, or that providers will deliver services as described. You use our services at your own risk.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  10. Contact Information
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  For questions about these Terms & Conditions, please contact us at:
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

export default Terms;
