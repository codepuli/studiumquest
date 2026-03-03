import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { FadeInSection } from "@/hooks/use-fade-in";

const testimonials = [
  {
    name: "Priya S.",
    role: "Parent of a 4-year-old",
    quote: "My daughter absolutely loves the Flash Cards! She carries them everywhere and keeps quizzing us about world facts. It's screen-free and she's learning without even realizing it.",
    rating: 5,
  },
  {
    name: "Rahul M.",
    role: "Parent of a 7-year-old",
    quote: "The Voyagers program has transformed how my son thinks about learning. He's now genuinely excited about geography and history. The Olympiad gave him real confidence.",
    rating: 5,
  },
  {
    name: "Anita K.",
    role: "Parent of twins, age 5",
    quote: "We tried many activity books but Studium's approach is unique. The combination of cards and workbooks keeps both my kids engaged for hours. Highly recommend!",
    rating: 5,
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <FadeInSection className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Parent Feedback</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-4">Loved by Families</h2>
        </FadeInSection>

        <FadeInSection className="max-w-2xl mx-auto">
          <div className="bento-box text-center relative min-h-[220px] flex flex-col justify-center">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`absolute inset-0 p-8 flex flex-col justify-center transition-opacity duration-500 ${i === current ? "opacity-100" : "opacity-0 pointer-events-none"}`}
              >
                <div className="flex justify-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground italic leading-relaxed mb-4">"{t.quote}"</p>
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? "bg-primary" : "bg-border"}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default Testimonials;
