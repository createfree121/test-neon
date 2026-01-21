import { Link } from "react-router-dom";
import { Wifi, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const footerLinks = {
  company: [
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ],
  services: [
    { name: "Cable Assistance", path: "/services", hash: "#cable" },
    { name: "Internet Guidance", path: "/services", hash: "#internet" },
    { name: "Streaming Support", path: "/services", hash: "#streaming" },
    { name: "Setup Help", path: "/services", hash: "#setup" },
  ],
  legal: [
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms & Conditions", path: "/terms" },
    { name: "Refund Policy", path: "/refund-policy" },
    { name: "Advertising Disclosure", path: "/advertising-disclosure" },
    { name: "Do Not Sell My Info", path: "/do-not-sell" },
    { name: "Cookie Policy", path: "/cookie-policy" },
    { name: "Disclaimer", path: "/disclaimer" },
  ],
  support: [
    { name: "FAQ", path: "/faq" },
    { name: "Get Assistance", path: "tel:(833) 611-6404", external: true },
    { name: "Customer Support", path: "/contact" },
  ],
};



export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Wifi className="h-8 w-8 text-primary" />
              <span className="font-display text-xl font-bold text-foreground">
                Neon<span className="text-primary">Signal</span>
              </span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm">
              An independent third-party service assistance platform helping customers navigate cable, internet, and streaming options. We provide expert guidance and support for your connectivity needs.
            </p>
            <div className="space-y-3">
              <a href="tel:(833) 611-6404" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                <Phone className="h-5 w-5" />
                <span>(833) 611-6404</span>
              </a>
              <a href="mailto:support@connectpro.com" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
                <span>support@neonsignal.com</span>
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.path + (link.hash || '')}>
                  <Link 
                    to={link.path} 
                    onClick={(e) => {
                      if (link.hash) {
                        setTimeout(() => {
                          const element = document.querySelector(link.hash);
                          if (element) {
                            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }
                        }, 100);
                      }
                    }}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.path}>
                  {link.external ? (
                    <a href={link.path} className="text-muted-foreground hover:text-primary transition-colors">
                      {link.name}
                    </a>
                  ) : (
                    <Link to={link.path} className="text-muted-foreground hover:text-primary transition-colors">
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        
      </div>

      {/* Legal Links Bar */}
      <div className="border-t border-border bg-background/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Independent Third-Party Disclosure */}
      <div className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 py-6">
          <p className="text-sm text-muted-foreground text-center max-w-4xl mx-auto leading-relaxed">
            <strong className="text-foreground">Independent Service Disclosure:</strong> NeonSignal is an independent third-party service assistance startup, launched in 2026, and is not affiliated with, endorsed by, or sponsored by any cable, internet, or streaming service provider. We do not sell internet, cable, or streaming plans. We charge a separate service/assistance fee for our guidance and support. Provider billing remains separate and unchanged. All trademarks and service marks are the property of their respective owners.
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-4">
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} NeonSignal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
