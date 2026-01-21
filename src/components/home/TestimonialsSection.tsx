import { useState, useEffect, useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    location: "Austin, TX",
    rating: 5,
    text: "ConnectPro made switching providers so easy! They found me a plan with faster speeds and better features. The installation was quick and professional.",
    service: "Internet + TV Bundle",
  },
  {
    name: "Michael R.",
    location: "Phoenix, AZ",
    rating: 5,
    text: "I called expecting a sales pitch but got genuine help instead. The rep compared multiple providers and helped me pick what actually made sense for my family.",
    service: "High-Speed Internet",
  },
  {
    name: "Jennifer L.",
    location: "Denver, CO",
    rating: 5,
    text: "Finally, an honest company that delivered on their promises. My internet is blazing fast and I'm saving significantly compared to my old provider.",
    service: "Fiber Internet",
  },
];

const stats = [
  { value: 50000, label: "Happy Customers", suffix: "+" },
  { value: 4.9, label: "Average Rating", suffix: "/5", decimals: 1 },
  { value: 99, label: "Customer Satisfaction", suffix: "%" },
  { value: 24, label: "Expert Support", suffix: "/7" },
];

const CountUp = ({ end, duration = 2000, suffix = "", decimals = 0 }: { end: number; duration?: number; suffix?: string; decimals?: number }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const countRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          const startTime = Date.now();
          const startValue = 0;

          const animate = () => {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentCount = startValue + (end - startValue) * easeOutQuart;

            setCount(currentCount);

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          animate();
        }
      },
      { threshold: 0.3 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => {
      if (countRef.current) {
        observer.unobserve(countRef.current);
      }
    };
  }, [end, duration, hasAnimated]);

  const formatNumber = (num: number) => {
    if (decimals > 0) {
      return num.toFixed(decimals);
    }
    return Math.floor(num).toLocaleString();
  };

  return (
    <div ref={countRef} className="text-3xl sm:text-4xl font-display font-bold gradient-text mb-2">
      {formatNumber(count)}{suffix}
    </div>
  );
};

export const TestimonialsSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-card" />
      <div className="absolute inset-0 hero-mesh opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            What Our <span className="gradient-text">Customers</span> Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Here's what real customers have to say 
            about their experience with ConnectPro.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="floating-card bg-background/50 glass rounded-xl p-6 border border-border/50"
            >
              {/* Quote Icon */}
              <Quote className="h-8 w-8 text-primary/30 mb-4" />

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/30 transition-all duration-300 hover:border-primary hover:scale-110 cursor-pointer">
                    <img 
                      src={`https://i.pravatar.cc/150?img=${index + 10}`} 
                      alt={testimonial.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
                <span className="text-xs text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {testimonial.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl bg-muted/30 border border-border/50"
            >
              <CountUp 
                end={stat.value} 
                suffix={stat.suffix} 
                decimals={stat.decimals || 0}
                duration={2000}
              />
              <p className="text-muted-foreground text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
