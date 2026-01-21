import { ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is ConnectPro the actual service provider?",
    answer: "No, ConnectPro is an independent authorized dealer. We partner with major internet, cable, and phone service providers to help you compare options and find the best deals in your area. We are not the actual service provider.",
  },
  {
    question: "Are there any hidden fees when I sign up through you?",
    answer: "We believe in complete transparency. Any applicable fees will be clearly disclosed before you sign up. Standard provider fees such as installation, equipment rental, or early termination fees are set by the service provider, not by us.",
  },
  {
    question: "How do you make money if your service is free to customers?",
    answer: "We receive compensation from service providers when customers sign up through our website. This allows us to offer our comparison and consultation services at no cost to you while still providing unbiased recommendations.",
  },
  {
    question: "What happens after I sign up for a service?",
    answer: "After you sign up, the service provider will contact you to schedule installation. We remain available to answer any questions and can help if you encounter any issues during the setup process.",
  },
];

export const FAQPreviewSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Header */}
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We believe in transparency. Here are answers to the most common 
              questions about how ConnectPro works and our relationship with providers.
            </p>
            <Link to="/faq">
              <Button variant="neon-outline" className="group">
                View All FAQs
                <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          {/* Right Column - FAQ Accordion */}
          <div className="bg-card rounded-2xl border border-border/50 p-6">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`faq-${index}`}
                  className="border border-border/50 rounded-xl px-4 data-[state=open]:border-primary/50 transition-colors"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-4 text-foreground hover:text-primary transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};
