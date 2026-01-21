import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Phone, ArrowRight } from "lucide-react";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqCategories = [
  {
    title: "About Our Service",
    faqs: [
      {
        question: "Are you an official cable or internet service provider?",
        answer: "No. NeonSignal is an independent third-party advisory service. We are NOT an internet service provider (ISP), NOT a cable company, and NOT affiliated with any telecom brand. We provide independent guidance to help you understand and navigate your connectivity options.",
      },
      {
        question: "Do you sell internet, cable, or streaming plans?",
        answer: "No. We do NOT sell internet, cable TV, or streaming services. We are independent advisors providing guidance only. We do NOT provide official ISP support, do NOT represent any telecom brand, and do NOT provide guaranteed technical fixes. All service decisions and purchases are made directly between you and your chosen provider.",
      },
      {
        question: "Do you charge for your services?",
        answer: "Yes. Our service fees are separate from provider charges. We charge for the assistance, guidance, and support we provide. These fees are clearly disclosed before you proceed with our services.",
      },
      {
        question: "Are you affiliated with any service providers?",
        answer: "No. NeonSignal is completely independent and is NOT affiliated with, authorized by, or endorsed by any cable, internet, or telecommunications company. We maintain complete independence to provide unbiased guidance. All mentions of providers are for informational purposes only.",
      },
    ],
  },
  {
    title: "Billing & Payments",
    faqs: [
      {
        question: "Will I still be billed by my service provider?",
        answer: "Yes. Provider billing remains completely unchanged. You will continue to be billed directly by your chosen service provider according to their terms and pricing. Our assistance fees are separate and distinct from provider charges.",
      },
      {
        question: "What forms of payment do you accept?",
        answer: "We accept major credit cards, debit cards, and electronic payment methods for our assistance service fees. All provider billing is handled directly by the provider.",
      },
      {
        question: "Can you help me with provider billing disputes?",
        answer: "We can provide guidance on how to contact your provider regarding billing issues. However, we do not have access to provider billing systems and cannot resolve billing disputes on your behalf. You must contact the provider directly for billing matters.",
      },
    ],
  },
  {
    title: "Privacy & Security",
    faqs: [
      {
        question: "Do you need my account passwords or sensitive information?",
        answer: "No. We never request provider account passwords, Social Security numbers, or sensitive financial credentials. We do not have access to provider systems or customer databases. Please review our Privacy Policy for details on how we handle your information.",
      },
      {
        question: "How do you protect my personal information?",
        answer: "We use industry-standard security measures and HTTPS encryption. We collect only the information necessary to provide guidance services. We never sell your personal data to third parties. See our Privacy Policy for complete details.",
      },
    ],
  },
  {
    title: "Service Coverage",
    faqs: [
      {
        question: "Which providers do you support?",
        answer: "We may reference multiple internet, cable, and streaming providers for guidance purposes only. Mention of provider names or trademarks® does not indicate affiliation, partnership, or endorsement. We maintain no formal relationships with any providers.",
      },
      {
        question: "Can you guarantee service availability in my area?",
        answer: "No. We cannot guarantee service availability, pricing, or provider acceptance. We provide assistance in exploring your options, but final decisions and service availability are determined by the individual providers.",
      },
    ],
  },
  {
    title: "Refunds & Cancellations",
    faqs: [
      {
        question: "Are your services refundable?",
        answer: "Yes. Refund requests may be submitted within 7 to 15 days of service purchase, depending on the type of assistance provided. Please review our Refund Policy page for complete eligibility details and terms.",
      },
      {
        question: "How do I request a refund?",
        answer: "Contact us at (833) 611-6404 or support@neonsignal.com within the applicable refund window. Include your full name, service date, and reason for the request. Refunds are processed within 7-10 business days upon approval.",
      },
      {
        question: "Can you cancel my provider service for me?",
        answer: "No. We cannot cancel, modify, or manage provider services on your behalf. You must contact your service provider directly to make changes to your service agreements.",
      },
    ],
  },
  {
    title: "Support & Assistance",
    faqs: [
      {
        question: "What type of guidance do you provide?",
        answer: "We help users understand internet/broadband service options, provide practical guidance on connectivity issues, and help you learn how to navigate service provider processes. We do NOT provide official service, ISP support, or represent any telecom brand.",
      },
      {
        question: "How do I contact customer support?",
        answer: "Our support team is available 24/7 by phone at (833) 611-6404 or via email at support@neonsignal.com. We're here to answer questions about our assistance services.",
      },
      {
        question: "Do you provide technical support for provider equipment?",
        answer: "No. We do not install, maintain, or repair provider equipment. For technical support with your internet, cable, or streaming equipment, you must contact your service provider directly.",
      },
    ],
  },
];

const FAQ = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        
        <div className="absolute inset-0 hero-mesh" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about our independent assistance services, pricing, and how we can help with your cable, internet, and streaming needs.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-12">
            {faqCategories.map((category) => (
              <div key={category.title}>
                <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                  {category.title}
                </h2>
                <Accordion 
                  type="single" 
                  collapsible 
                  className="space-y-4"
                  value={hoveredItem || undefined}
                  onValueChange={setHoveredItem}
                >
                  {category.faqs.map((faq, index) => {
                    const itemValue = `${category.title}-${index}`;
                    return (
                      <AccordionItem
                        key={index}
                        value={itemValue}
                        className="bg-card border border-border/50 rounded-xl px-6 data-[state=open]:border-primary/50 transition-colors"
                        onMouseEnter={() => setHoveredItem(itemValue)}
                        onMouseLeave={() => setHoveredItem(null)}
                      >
                        <AccordionTrigger className="text-left hover:no-underline py-4 text-foreground hover:text-primary transition-colors">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    );
                  })}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-2xl font-bold text-foreground mb-4">
            Still Have Questions?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Our expert team is available to provide personalized guidance and support 
            with any questions not covered here.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:(833) 611-6404">
              <Button variant="neon" size="lg" className="gap-2">
                <Phone className="h-5 w-5" />
                Request Assistance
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

export default FAQ;
