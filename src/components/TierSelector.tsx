import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FadeInSection } from "@/hooks/use-fade-in";
import { Globe, Compass, Sparkles, BookOpen, Trophy, Calendar, Star, Users } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const tiers = [
  {
    id: "explorers",
    title: "Little Explorers",
    badge: "Nursery & KG",
    icon: Globe,
    focusLabel: "World Wonders & Discovery.",
    focusDescription:
      "A gentle, play-based introduction to general knowledge through stories, visuals, and hands-on activities.",
    dialogDetails: {
      subtitle: "Ages 3–6 · Nursery & KG",
      description:
        "Little Explorers is designed to gently spark curiosity in young minds through vibrant visuals, storytelling, and hands-on play. No screens, no pressure — just the joy of discovering the world.",
      highlights: [
        { icon: Sparkles, text: "Collectible GK Flash Cards with fun illustrations" },
        { icon: BookOpen, text: "Activity books with puzzles, coloring & simple quizzes" },
        { icon: Trophy, text: "Participation in the GK Olympiad with certificates & prizes" },
        { icon: Globe, text: "Topics: World Wonders, Animals, Space, Food & Culture" },
      ],
    },
  },
  {
    id: "voyagers",
    title: "Studium Voyagers",
    badge: "Grade 1 to 5",
    icon: Compass,
    focusLabel: "Global Strategy & Mastery.",
    focusDescription:
      "Competitive-level GK challenges, collectible flash cards, and strategic thinking exercises.",
    dialogDetails: {
      subtitle: "Ages 6–11 · Grade 1 to 5",
      description:
        "Voyagers is built for curious, competitive kids who love a challenge. Think deeper questions, strategic card play, and a real Olympiad experience that builds confidence and knowledge.",
      highlights: [
        { icon: Sparkles, text: "Advanced GK Flash Cards with strategy-based gameplay" },
        { icon: BookOpen, text: "Workbooks with critical thinking & reasoning challenges" },
        { icon: Trophy, text: "Compete in India's first GK Olympiad — medals, rankings & glory" },
        { icon: Compass, text: "Topics: History, Science, Geography, Current Affairs & more" },
      ],
    },
  },
];

const TierSelector = () => {
  const [openTier, setOpenTier] = useState<string | null>(null);

  const activeTier = tiers.find((t) => t.id === openTier);

  return (
    <section id="programs" className="py-24 dot-grid">
      <div className="container mx-auto px-4">
        <FadeInSection className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Our Programs</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-4">Choose Your Quest</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Two tiers crafted for different stages of a child's learning journey.
          </p>
        </FadeInSection>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Explorer Card */}
          <FadeInSection>
            <div
              className="relative overflow-hidden rounded-[2rem] border-2 border-explorer/30 p-6 shadow-md cursor-pointer group transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg, hsl(130 45% 95%) 0%, hsl(130 45% 90%) 40%, hsl(45 100% 95%) 100%)",
              }}
              onClick={() => setOpenTier("explorers")}
            >
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-explorer/15 -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-primary/10 translate-y-1/2 -translate-x-1/2" />
              <div className="absolute top-1/2 right-4 w-16 h-16 rounded-full bg-explorer/10 opacity-60" />

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-explorer/20 flex items-center justify-center mb-5 group-hover:bg-explorer/30 transition-colors">
                  <Globe className="h-8 w-8 text-explorer" />
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-explorer/15 text-explorer text-xs font-bold mb-4 uppercase tracking-wider">
                  <Star className="h-3 w-3" />
                  Nursery & KG
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Little Explorers</h3>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "hsl(130 20% 30%)" }}>
                  Focus: <strong className="text-foreground">{tiers[0].focusLabel}</strong> {tiers[0].focusDescription}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button className="rounded-full bg-explorer hover:bg-explorer/85 text-white font-semibold shadow-md">
                    Learn More
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-explorer/40 text-explorer font-semibold bg-background/60 hover:bg-explorer/10"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a href="https://tally.so/r/2EzXZj" target="_blank" rel="noopener noreferrer">
                      Register Now
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </FadeInSection>

          {/* Voyager Card */}
          <FadeInSection>
            <div
              className="relative overflow-hidden rounded-[2rem] border-2 border-voyager/30 p-6 shadow-md cursor-pointer group transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg, hsl(210 100% 95%) 0%, hsl(210 80% 90%) 40%, hsl(210 10% 92%) 100%)",
              }}
              onClick={() => setOpenTier("voyagers")}
            >
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-voyager/15 -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-voyager/10 translate-y-1/2 -translate-x-1/2" />
              <div className="absolute top-1/2 right-4 w-16 h-16 rounded-full bg-voyager-silver/20 opacity-60" />

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-voyager/20 flex items-center justify-center mb-5 group-hover:bg-voyager/30 transition-colors">
                  <Compass className="h-8 w-8 text-voyager" />
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-voyager/15 text-voyager text-xs font-bold mb-4 uppercase tracking-wider">
                  <Users className="h-3 w-3" />
                  Grade 1 to 5
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Studium Voyagers</h3>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "hsl(210 20% 30%)" }}>
                  Focus: <strong className="text-foreground">{tiers[1].focusLabel}</strong> {tiers[1].focusDescription}
                </p>
                <Button
                  className="rounded-full bg-voyager hover:bg-voyager/85 text-white font-semibold shadow-md"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>

      {/* Learn More Dialog */}
      <Dialog open={!!openTier} onOpenChange={(open) => !open && setOpenTier(null)}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          {activeTier && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-1">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    activeTier.id === "explorers" ? "bg-explorer/15" : "bg-voyager/15"
                  }`}>
                    <activeTier.icon className={`h-5 w-5 ${
                      activeTier.id === "explorers" ? "text-explorer" : "text-voyager"
                    }`} />
                  </div>
                  <div>
                    <DialogTitle className="text-xl font-bold">{activeTier.title}</DialogTitle>
                    <DialogDescription className="text-xs mt-0.5">
                      {activeTier.dialogDetails.subtitle}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {activeTier.dialogDetails.description}
              </p>

              <div className="space-y-3 mt-2">
                <p className="text-xs font-semibold text-foreground uppercase tracking-wider">What's included</p>
                {activeTier.dialogDetails.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      activeTier.id === "explorers" ? "bg-explorer/10" : "bg-voyager/10"
                    }`}>
                      <h.icon className={`h-4 w-4 ${
                        activeTier.id === "explorers" ? "text-explorer" : "text-voyager"
                      }`} />
                    </div>
                    <p className="text-sm text-foreground">{h.text}</p>
                  </div>
                ))}
              </div>

              {/* Registration teaser */}
              {activeTier.id === "explorers" ? (
                <div className="mt-4 p-4 rounded-2xl bg-explorer/10 border border-explorer/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-4 w-4 text-explorer" />
                    <p className="text-sm font-semibold text-foreground">
                      Little Explorers 2026 Olympiad — registrations are LIVE
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    Open to kids in Montessori & Kindergarten (below Grade 1).{" "}
                    <strong className="text-foreground">Spots fill up fast — register today!</strong>
                  </p>
                  <Button asChild className="rounded-full bg-explorer hover:bg-explorer/85 text-white font-semibold w-full">
                    <a href="https://tally.so/r/2EzXZj" target="_blank" rel="noopener noreferrer">
                      Register Now
                    </a>
                  </Button>
                </div>
              ) : (
                <div className="mt-4 p-4 rounded-2xl bg-primary/5 border border-primary/10">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <p className="text-sm font-semibold text-foreground">2026 Olympiad Registrations</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Registration dates for the 2026 season will be announced very soon.{" "}
                    <strong className="text-foreground">
                      Spots are expected to fill up fast — be among the first to know!
                    </strong>
                  </p>
                  <p className="text-xs text-primary font-semibold mt-2">
                    💬 Message us on WhatsApp to get early access & priority updates.
                  </p>
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default TierSelector;
