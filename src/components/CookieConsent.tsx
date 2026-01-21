import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { X } from "lucide-react";

export const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setShowBanner(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookieConsent", "declined");
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-t border-border shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center sm:text-left flex-1">
            This site uses cookies for analytics and advertising purposes. By clicking "Accept All", you consent to our use of cookies to enhance your experience and serve targeted ads. You can decline non-essential cookies or read our{" "}
            <Link to="/cookie-policy" className="text-primary hover:underline">
              Cookie Policy
            </Link>{" "}
            for more details.
          </p>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Button
              variant="outline"
              onClick={handleDecline}
              className="min-w-[100px]"
            >
              Decline
            </Button>
            <Button
              variant="default"
              onClick={handleAccept}
              className="min-w-[120px] bg-[#FF8C42] hover:bg-[#FF8C42]/90 text-white"
            >
              Accept All
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
