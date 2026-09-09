import { FadeInSection } from "@/hooks/use-fade-in";
import { Download, FileText, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import worksheetPreview from "@/assets/worksheet-1-preview.jpg";

// Free Tally form gate: replace with your published Tally form URL,
// and set the form's post-submit redirect to /worksheet-1-little-explorers.pdf
const TALLY_FORM_URL = "https://tally.so/r/REPLACE_WITH_YOUR_FORM_ID";

const worksheets = [
  {
    title: "Little Explorers Worksheet 1",
    tier: "Little Explorers · Nursery & KG",
    description:
      "A free 4-page printable to kick-start Olympiad prep — patterns, shapes, general knowledge, and a fun Earth Day maze.",
    pages: "4 pages",
    href: "/worksheet-1-little-explorers.pdf",
    downloadName: "Studium-Quest-Little-Explorers-Worksheet-1.pdf",
    preview: worksheetPreview,
  },
];

const Worksheets = () => {
  return (
    <section id="worksheets" className="py-24 bg-background dot-grid">
      <div className="container mx-auto px-4">
        <FadeInSection className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Practice Corner</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Free Worksheets for Little Minds
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Download printable worksheets to help your child prepare for the Little Explorers Olympiad — and build a daily habit of curiosity.
          </p>
        </FadeInSection>

        <div className="max-w-4xl mx-auto grid gap-8">
          {worksheets.map((ws) => (
            <FadeInSection key={ws.title}>
              <div className="bento-box grid md:grid-cols-[240px_1fr] gap-6 items-center">
                <a
                  href={TALLY_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-[1.5rem] overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow"
                >
                  <img
                    src={ws.preview}
                    alt={`Preview of ${ws.title} — printable GK practice worksheet for kindergarten kids`}
                    className="w-full h-auto"
                    loading="lazy"
                  />
                </a>
                <div className="text-center md:text-left">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 rounded-full px-3 py-1 mb-3">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {ws.tier}
                  </span>
                  <h3 className="text-xl font-bold text-foreground mb-2">{ws.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{ws.description}</p>
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6">
                      <a href={TALLY_FORM_URL} target="_blank" rel="noopener noreferrer">
                        <Download className="h-4 w-4 mr-2" aria-hidden="true" />
                        Get Free Worksheet
                      </a>
                    </Button>
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      PDF · {ws.pages} · Print-friendly
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-3 max-w-sm">
                    Enter your details on the next page — the worksheet downloads automatically.
                  </p>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>

        <FadeInSection className="text-center mt-10">
          <p className="text-sm text-muted-foreground">
            New worksheets are added regularly — check back soon for more.
          </p>
        </FadeInSection>
      </div>
    </section>
  );
};

export default Worksheets;
