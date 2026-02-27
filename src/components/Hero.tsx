import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center dot-grid pt-16">
      <div className="container mx-auto px-4 py-20 text-center max-w-3xl">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold">
          🏆 India's First GK Olympiad for Kids
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight mb-6">
          Where Curiosity Meets{" "}
          <span className="text-primary">Excellence.</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          India's first GK-focused Olympiad and collectible Flash Cards for the next generation of thinkers.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="rounded-full text-base font-semibold px-8 gap-2">
            <a href="#contact">
              Learn more about Studium Quest Olympiads 2026
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full text-base font-semibold px-8">
            <a href="#products">Explore Products</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
