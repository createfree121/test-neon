import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle } from "lucide-react";

const DoNotSell = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    toast({
      title: "Request Submitted",
      description: "We will process your request within 45 days.",
    });
    setEmail("");
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Hero Section with Gradient */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-background to-background" />
        <div className="absolute inset-0 hero-mesh opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Do Not Sell</span> My Personal Information
            </h1>
            <div className="h-1 w-24 bg-gradient-to-r from-primary via-purple-500 to-pink-500 rounded-full mx-auto mt-6" />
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
                  Your Privacy Rights
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Under the California Consumer Privacy Act (CCPA) and similar privacy laws, you have the right to opt out of the "sale" of your personal information. While NeonSignal does not sell personal information in the traditional sense, certain data sharing practices may be considered a "sale" under the broad definitions in these laws.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  What This Means
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  When you submit a "Do Not Sell" request, we will:
                </p>
                <ul className="space-y-3">
                  {[
                    "Stop sharing your personal information with third parties for cross-context behavioral advertising",
                    "Limit the sharing of your data with service providers to only what is necessary to fulfill your service requests",
                    "Continue to process your information for essential services and legal obligations",
                    "Apply your preference to all data associated with your email address",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Submit Your Request
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  To opt out of the sale of your personal information, please provide your email address below. We will process your request within 45 days as required by law.
                </p>

                <form onSubmit={handleSubmit} className="bg-card rounded-xl p-6 border border-border/50">
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email Address
                      </label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        required
                        className="bg-background"
                      />
                    </div>
                    <Button
                      type="submit"
                      variant="neon"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto"
                    >
                      {isSubmitting ? "Submitting..." : "Submit Opt-Out Request"}
                    </Button>
                  </div>
                </form>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Other Ways to Submit
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  You may also submit your request by:
                </p>
                <div className="bg-card rounded-lg p-4 mt-4 border border-border">
                  <p className="text-muted-foreground">Email: privacy@neonsignal.com</p>
                  <p className="text-muted-foreground">Phone: (833) 611-6404</p>
                  <p className="text-muted-foreground">Mail: NeonSignal Privacy Team, [Address]</p>
                </div>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
                  Verification
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  To protect your privacy, we may need to verify your identity before processing your request. We will only use the information you provide for verification purposes and will delete it after processing your request.
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default DoNotSell;
