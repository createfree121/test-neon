import { Layout } from "@/components/layout/Layout";

const CookiePolicy = () => {
  return (
    <Layout>
      {/* Hero Section with Gradient */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-background to-background" />
        <div className="absolute inset-0 hero-mesh opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Cookie</span> & Tracking Policy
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
                  What Are Cookies?
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Cookies are small text files that are placed on your device when you visit a website. They help websites remember your preferences, understand how you use the site, and improve your overall experience. Cookies can be "session" cookies (deleted when you close your browser) or "persistent" cookies (remain on your device for a set period).
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  How We Use Cookies
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  NeonSignal uses cookies and similar tracking technologies for the following purposes:
                </p>
                
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-card to-primary/5 rounded-lg p-4 border border-primary/20 shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="font-semibold text-foreground mb-2">Essential Cookies</h3>
                    <p className="text-sm text-muted-foreground">
                      Required for the website to function properly. These cannot be disabled and include cookies for security, form submission, and basic functionality.
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-card to-purple-500/5 rounded-lg p-4 border border-purple-500/20 shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="font-semibold text-foreground mb-2">Analytics Cookies</h3>
                    <p className="text-sm text-muted-foreground">
                      Help us understand how visitors interact with our website. We use this data to improve our services and user experience. This includes tools like Google Analytics.
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-card to-pink-500/5 rounded-lg p-4 border border-pink-500/20 shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="font-semibold text-foreground mb-2">Marketing Cookies</h3>
                    <p className="text-sm text-muted-foreground">
                      Used to track visitors across websites to display relevant advertisements. These cookies are set by our advertising partners and may be used to build a profile of your interests.
                    </p>
                  </div>
                  
                  <div className="bg-card rounded-lg p-4 border border-border">
                    <h3 className="font-semibold text-foreground mb-2">Functional Cookies</h3>
                    <p className="text-sm text-muted-foreground">
                      Remember your preferences and choices to provide enhanced, personalized features. This includes remembering your ZIP code or service preferences.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Third-Party Cookies
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Some cookies are placed by third-party services that appear on our pages. We do not control these cookies and recommend reviewing the privacy policies of these third parties. Common third-party services we use include Google Analytics, Facebook Pixel, and various advertising networks.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Managing Your Cookie Preferences
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You have several options for managing cookies:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li><strong className="text-foreground">Browser Settings:</strong> Most browsers allow you to block or delete cookies through their settings menu.</li>
                  <li><strong className="text-foreground">Opt-Out Tools:</strong> Use industry opt-out tools like the Digital Advertising Alliance's opt-out page.</li>
                  <li><strong className="text-foreground">Do Not Track:</strong> Some browsers support "Do Not Track" signals. We honor these signals where technically feasible.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Note that disabling certain cookies may affect the functionality of our website and limit your ability to use certain features.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Contact Us
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have questions about our use of cookies, please contact us at:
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

export default CookiePolicy;
