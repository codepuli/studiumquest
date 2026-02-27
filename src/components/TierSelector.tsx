import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FadeInSection } from "@/hooks/use-fade-in";
import { Globe, Compass, X, Sparkles, BookOpen, Trophy, Calendar } from "lucide-react";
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
    color: "explorer",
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
    color: "voyager",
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
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">Choose Your Quest</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Two tiers crafted for different stages of a child's learning journey.
          </p>
        </FadeInSection>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {tiers.map((tier) => (
            <FadeInSection key={tier.id}>
              <div className={`bento-box h-full border-${tier.color}/30 bg-${tier.color}-light/50 relative overflow-hidden`}>
                <div className={`absolute top-0 right-0 w-32 h-32 bg-${tier.color}/10 rounded-full -translate-y-1/2 translate-x-1/2`} />
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-2xl bg-${tier.color}/15 flex items-center justify-center mb-5`}>
                    <tier.icon className={`h-7 w-7 text-${tier.color}`} />
                  </div>
                  <div className={`inline-block px-3 py-1 rounded-full bg-${tier.color}/10 text-${tier.color} text-xs font-semibold mb-4`}>
                    {tier.badge}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{tier.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    Focus: <strong className="text-foreground">{tier.focusLabel}</strong> {tier.focusDescription}
                  </p>
                  <Button
                    onClick={() => setOpenTier(tier.id)}
                    className={`rounded-full bg-${tier.color} hover:bg-${tier.color}/90 text-white font-semibold`}
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>

      {/* Learn More Dialog */}
      <Dialog open={!!openTier} onOpenChange={(open) => !open && setOpenTier(null)}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          {activeTier && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-1">
                  <div className={`w-10 h-10 rounded-xl bg-${activeTier.color}/15 flex items-center justify-center`}>
                    <activeTier.icon className={`h-5 w-5 text-${activeTier.color}`} />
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
                    <div className={`w-8 h-8 rounded-lg bg-${activeTier.color}/10 flex items-center justify-center shrink-0 mt-0.5`}>
                      <h.icon className={`h-4 w-4 text-${activeTier.color}`} />
                    </div>
                    <p className="text-sm text-foreground">{h.text}</p>
                  </div>
                ))}
              </div>

              {/* Registration teaser */}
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
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default TierSelector;
