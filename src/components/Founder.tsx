import { FadeInSection } from "@/hooks/use-fade-in";

const Founder = () => {
  return (
    <section id="team" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <FadeInSection className="text-center mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Founder</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            The Person Behind the Quest
          </h2>
        </FadeInSection>

        <FadeInSection className="max-w-3xl mx-auto">
          <div className="bento-box p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/15 flex items-center justify-center text-2xl font-extrabold text-primary shrink-0">
                NN
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">Nikhil Narayanan</h3>
                <p className="text-sm text-muted-foreground">Founder</p>
              </div>
            </div>

            <p className="text-base text-muted-foreground leading-relaxed">
              An electrical engineer from NIT Warangal with a master's in marketing from SIBM Pune, Nikhil has spent
              over two decades in the corporate world while never quite outgrowing his love for quizzing — he was the
              national champion of the Tata Crucible Campus Quiz in 2007 and national runner-up at the Business Today
              Acumen Quiz in 2006. He writes on science, technology and history in English and Malayalam, and won the
              Kerala Government's Science Journalism Award in 2018. Studium Quest grew out of that same unending
              thirst: to make learning a little less boring for the next generation.
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default Founder;
