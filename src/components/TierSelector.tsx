import { Button } from "@/components/ui/button";
import { FadeInSection } from "@/hooks/use-fade-in";
import { Globe, Compass } from "lucide-react";

const TierSelector = () => {
  return (
    <section id="programs" className="py-24 dot-grid">
      <div className="container mx-auto px-4">
        <FadeInSection className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Our Programs</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">Choose Your Quest</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Two tiers crafted for different stages of a child's learning journey.
          </p>
        </FadeInSection>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Little Explorers */}
          <FadeInSection>
            <div className="bento-box h-full border-explorer/30 bg-explorer-light/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-explorer/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-explorer/15 flex items-center justify-center mb-5">
                  <Globe className="h-7 w-7 text-explorer" />
                </div>
                <div className="inline-block px-3 py-1 rounded-full bg-explorer/10 text-explorer text-xs font-semibold mb-4">
                  Nursery & KG
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Little Explorers</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  Focus: <strong className="text-foreground">World Wonders & Discovery.</strong> A gentle, play-based introduction to general knowledge through stories, visuals, and hands-on activities.
                </p>
                <Button asChild className="rounded-full bg-explorer hover:bg-explorer/90 text-white font-semibold">
                  <a href="#contact">Learn More</a>
                </Button>
              </div>
            </div>
          </FadeInSection>

          {/* Studium Voyagers */}
          <FadeInSection>
            <div className="bento-box h-full border-voyager/30 bg-voyager-light/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-voyager/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-voyager/15 flex items-center justify-center mb-5">
                  <Compass className="h-7 w-7 text-voyager" />
                </div>
                <div className="inline-block px-3 py-1 rounded-full bg-voyager/10 text-voyager text-xs font-semibold mb-4">
                  Grade 1 to 5
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Studium Voyagers</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  Focus: <strong className="text-foreground">Global Strategy & Mastery.</strong> Competitive-level GK challenges, collectible trump cards, and strategic thinking exercises.
                </p>
                <Button asChild className="rounded-full bg-voyager hover:bg-voyager/90 text-white font-semibold">
                  <a href="#contact">Learn More</a>
                </Button>
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

export default TierSelector;
