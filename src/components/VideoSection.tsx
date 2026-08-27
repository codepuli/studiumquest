import { FadeInSection } from "@/hooks/use-fade-in";
import { Play } from "lucide-react";

const VideoSection = () => {
  return (
    <FadeInSection>
      <section className="py-16 sm:py-20 dot-grid">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary mb-4">
              <Play className="h-3.5 w-3.5" />
              Watch it in action
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground mb-3">
              See the Little Explorers Olympiad come alive
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              A quick glimpse into how curious young minds discover, play, and grow with Studium Quest.
            </p>
          </div>

          <div className="relative w-full overflow-hidden rounded-[32px] border border-border shadow-xl bg-black aspect-video">
            <iframe
              id="js_video_iframe"
              src="https://jumpshare.com/embed/hV5G9FexKOgOUn4CNLyi"
              title="Studium Quest Little Explorers Olympiad video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full"
            />
          </div>
        </div>
      </section>
    </FadeInSection>
  );
};

export default VideoSection;
