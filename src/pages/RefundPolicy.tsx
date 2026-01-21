import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Phone, Mail } from "lucide-react";

const RefundPolicy = () => {
  return (
    <Layout>
      {/* Hero Section with Gradient */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-background to-background" />
        <div className="absolute inset-0 hero-mesh opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Refund</span> Policy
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
              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  1. Overview
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  At NeonSignal, we strive to provide exceptional service assistance. This Refund Policy outlines the terms and conditions under which refund requests may be submitted and processed for our service fees. Please note that we are an independent third-party assistance platform and do not sell or bill for internet, cable, or streaming services themselves.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  2. Refund Eligibility Window
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Refund requests can be submitted within <strong className="text-foreground">7 to 15 days</strong> of your service purchase, depending on the type of assistance provided:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li><strong className="text-foreground">Consultation Services:</strong> 15-day refund window</li>
                  <li><strong className="text-foreground">Setup Assistance:</strong> 10-day refund window</li>
                  <li><strong className="text-foreground">Technical Support:</strong> 7-day refund window</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  3. What This Refund Policy Covers
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  This policy applies ONLY to the service fees charged by NeonSignal for our assistance services. This policy does <strong className="text-foreground">NOT</strong> cover:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Charges from internet, cable, or streaming service providers</li>
                  <li>Provider installation fees</li>
                  <li>Provider equipment charges</li>
                  <li>Provider monthly subscription fees</li>
                  <li>Any charges billed directly by service providers</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  For refunds related to provider charges, you must contact the service provider directly. NeonSignal has no authority over provider billing or refunds.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  4. Refund Eligibility Criteria
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Refunds may be considered based on the following criteria:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Request is submitted within the applicable refund window</li>
                  <li>Assistance has not yet been fully delivered</li>
                  <li>You have not utilized the full scope of services purchased</li>
                  <li>There was a clear service failure or miscommunication on our part</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  <strong className="text-foreground">Please note:</strong> If our team has already provided substantial assistance, completed setup guidance, or delivered the consultation services you requested, refund eligibility may be limited or prorated based on services rendered.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  5. Non-Refundable Situations
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Refunds will NOT be provided in the following situations:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Request is made after the applicable refund window has expired</li>
                  <li>Services have been fully delivered and completed</li>
                  <li>You changed your mind after receiving assistance</li>
                  <li>Issues with the service provider's plans, pricing, or service quality (these must be addressed with the provider)</li>
                  <li>You are dissatisfied with the provider's service after we helped you set it up</li>
                  <li>Failure to cancel provider services directly with the provider</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  6. How to Request a Refund
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To submit a refund request, please contact our support team within the applicable refund window:
                </p>
                <div className="bg-card rounded-lg p-6 mt-4 border border-border space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-foreground font-medium">Phone</p>
                      <a href="tel:(833) 611-6404" className="text-primary hover:underline">(833) 611-6404</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-foreground font-medium">Email</p>
                      <a href="mailto:refunds@neonsignal.com" className="text-primary hover:underline">refunds@neonsignal.com</a>
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  When submitting your request, please include:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Your full name and contact information</li>
                  <li>Date of service purchase</li>
                  <li>Description of the services purchased</li>
                  <li>Reason for refund request</li>
                  <li>Any relevant transaction or order numbers</li>
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  7. Refund Processing
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Once your refund request is received, our team will review it within 3-5 business days. If approved, refunds will be processed to the original payment method within 7-10 business days. You will receive email confirmation once the refund has been processed.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  8. Partial Refunds
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  In some cases, we may offer partial refunds if services were partially delivered or if there were extenuating circumstances. The amount of any partial refund will be determined on a case-by-case basis and will reflect the value of services already provided.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  9. Important Reminder About Provider Charges
                </h2>
                <div className="bg-primary/10 border border-primary/30 rounded-lg p-6">
                  <p className="text-foreground font-semibold mb-3">
                    Critical Distinction:
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    NeonSignal is not a service provider. We do not sell internet, cable, or streaming plans. Our refund policy applies ONLY to our assistance fees. You will still be billed separately by your chosen service provider, and those charges are governed by the provider's own billing and refund policies. To cancel or request refunds from providers, you must contact them directly.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  10. Changes to This Policy
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify this Refund Policy at any time. Changes will be posted on this page with an updated "Last Updated" date. Your continued use of our services following any changes constitutes acceptance of the revised policy.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  11. Questions?
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If you have any questions about our Refund Policy, please don't hesitate to reach out:
                </p>
                <Link to="/contact">
                  <Button variant="neon" size="lg">
                    Contact Support
                  </Button>
                </Link>
              </section>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default RefundPolicy;
