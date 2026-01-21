import { Layout } from "@/components/layout/Layout";

const Privacy = () => {
  return (
    <Layout>
      {/* Hero Section with Gradient */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="absolute inset-0 hero-mesh opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Privacy</span> Policy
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
              {/* Decorative gradient card */}
              <div className="bg-gradient-to-br from-primary/10 via-purple-500/10 to-pink-500/10 border border-primary/20 rounded-2xl p-6 shadow-lg">
                <p className="text-foreground font-semibold text-lg leading-relaxed">
                  Your privacy matters to us. This policy explains how we protect and handle your personal information.
                </p>
              </div>
              <section className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50 shadow-md hover:shadow-lg transition-shadow">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    1. Introduction
                  </span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  NeonSignal ("we," "our," or "us") is an independent third-party service assistance provider. We respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our assistance services. Please read this policy carefully to understand our practices regarding your personal data.
                </p>
              </section>

              <section className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50 shadow-md hover:shadow-lg transition-shadow">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    2. Information We Collect
                  </span>
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We collect information that you provide directly to us, including:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Name, email address, phone number, and physical address</li>
                  <li>ZIP code and service location information</li>
                  <li>Service preferences and inquiry details</li>
                  <li>Communication records when you contact us</li>
                  <li>Any other information you choose to provide</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  We also automatically collect certain information when you visit our website, including IP address, browser type, device information, pages visited, and referring URLs through cookies and similar technologies.
                </p>
              </section>

              <section className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50 shadow-md hover:shadow-lg transition-shadow">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    3. How We Use Your Information
                  </span>
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Process your service inquiries and requests</li>
                  <li>Connect you with appropriate service providers</li>
                  <li>Communicate with you about services, promotions, and updates</li>
                  <li>Improve our website and customer experience</li>
                  <li>Analyze usage patterns and optimize our services</li>
                  <li>Comply with legal obligations and protect our rights</li>
                </ul>
              </section>

              <section className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50 shadow-md hover:shadow-lg transition-shadow">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    4. Information Sharing
                  </span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may share your information with service providers to fulfill your service requests. We do not sell your personal information to third parties for their marketing purposes. We may share information with trusted partners who assist in operating our website and conducting our business, subject to confidentiality agreements.
                </p>
              </section>

              <section className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50 shadow-md hover:shadow-lg transition-shadow">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    5. Your Rights and Choices
                  </span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Depending on your location, you may have rights regarding your personal information, including the right to access, correct, delete, or port your data. California residents have additional rights under the CCPA. To exercise these rights, please contact us at privacy@neonsignal.com.
                </p>
              </section>

              <section className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50 shadow-md hover:shadow-lg transition-shadow">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    6. Data Security
                  </span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
                </p>
              </section>

              <section className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50 shadow-md hover:shadow-lg transition-shadow">
                <h2 className="font-display text-2xl font-semibold mb-4">
                  <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    7. Contact Us
                  </span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have questions about this Privacy Policy or our data practices, please contact us at:
                </p>
                <div className="bg-card rounded-lg p-4 mt-4 border border-border">
                  <p className="text-foreground">NeonSignal Privacy Team</p>
                  <p className="text-muted-foreground">Email: privacy@neonsignal.com</p>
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

export default Privacy;
