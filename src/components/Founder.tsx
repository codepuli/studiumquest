import { GraduationCap, Trophy, PenLine, Award } from "lucide-react";
import { FadeInSection } from "@/hooks/use-fade-in";

const highlights = [
  { icon: GraduationCap, text: "B.Tech in Electrical Engineering, NIT Warangal · Master's in Marketing, SIBM Pune" },
  { icon: Trophy, text: "National Champion, Tata Crucible Campus Quiz (2007)" },
  { icon: Award, text: "National Runner-up, Business Today Acumen Quiz (2006) · Kerala Government Science Journalism Award (2018)" },
  { icon: PenLine, text: "Writes in English and Malayalam on science, technology and history" },
];

const Founder = () => {
  return (
    <section id="team" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <FadeInSection className="text-center mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Founder & Mentor</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            The People Behind the Quest
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Studium Quest is built by people who genuinely believe learning should never feel boring.
          </p>
        </FadeInSection>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          <FadeInSection>
            <div className="bento-box h-full p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/15 flex items-center justify-center text-2xl font-extrabold text-primary shrink-0">
                  NN
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Nikhil Narayanan</h3>
                  <p className="text-sm text-muted-foreground">Founder</p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                With over two decades of corporate experience, Nikhil's unending thirst to make the process of
                learning a little less boring led him to create Studium Quest.
              </p>

              <div className="space-y-3">
                {highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <h.icon className="h-4 w-4 text-primary" />
                    </div>
                    <p className="text-sm text-foreground">{h.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeInSection>

          <FadeInSection>
            <div className="bento-box h-full p-8 flex flex-col items-center justify-center text-center border-dashed">
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-5">
                <GraduationCap className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Our Mentor</h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                Details about our mentor will be revealed shortly. Watch this space.
              </p>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

export default Founder;
