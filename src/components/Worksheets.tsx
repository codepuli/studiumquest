import { FadeInSection } from "@/hooks/use-fade-in";
import { BookOpen, Download, FileText, ListChecks, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import worksheet1Preview from "@/assets/worksheet-1-preview.jpg";
import worksheet2Preview from "@/assets/worksheet-2-preview.jpg";
import workbookPreview from "@/assets/workbook-preview.jpg";

// Free Tally form gate: replace with your published Tally form URL,
// and set the form's post-submit redirect to the worksheet PDF
const TALLY_FORM_URL = "https://tally.so/r/REPLACE_WITH_YOUR_FORM_ID";

const worksheets = [
  {
    title: "Little Explorers Kindergarten Workbook",
    tier: "Little Explorers · Nursery & KG",
    badge: "Workbook",
    description:
      "Our flagship 20-page practice workbook — brain teasers, math magic, mazes, phonics, GK about India, good habits, and a trophy badge at the finish line.",
    topics: ["Brain Teasers", "Math & Logic", "Phonics", "GK — India", "Good Habits", "Mazes"],
    pages: "20 pages",
    href: "/little-explorers-kg-workbook.pdf",
    downloadName: "Studium-Quest-Little-Explorers-KG-Workbook.pdf",
    preview: workbookPreview,
    featured: true,
  },
  {
    title: "Little Explorers Worksheet 1",
    tier: "Little Explorers · Nursery & KG",
    badge: "Worksheet",
    description:
      "A free 4-page printable to kick-start Olympiad prep — patterns, shapes, general knowledge, and a fun Earth Day maze.",
    topics: ["Patterns", "Shapes", "General Knowledge", "Maze"],
    pages: "4 pages",
    href: "/worksheet-1-little-explorers.pdf",
    downloadName: "Studium-Quest-Little-Explorers-Worksheet-1.pdf",
    preview: worksheet1Preview,
    featured: false,
  },
  {
    title: "Little Explorers Worksheet 2",
    tier: "Little Explorers · Nursery & KG",
    badge: "Worksheet",
    description:
      "A 3-page printable covering fine-motor tracing, prepositions, counting, letter sounds, true-or-false GK, and colouring the Indian flag.",
    topics: ["Tracing", "Counting", "Letter Sounds", "True or False", "Flag Colouring"],
    pages: "3 pages",
    href: "/worksheet-2-little-explorers.pdf",
    downloadName: "Studium-Quest-Little-Explorers-Worksheet-2.pdf",
    preview: worksheet2Preview,
    featured: false,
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
            Download printable worksheets and workbooks to help your child prepare for the Little Explorers Olympiad — and build a daily habit of curiosity.
          </p>
        </FadeInSection>

        <div className="max-w-4xl mx-auto grid gap-8">
          {worksheets.map((ws) => (
            <FadeInSection key={ws.title}>
              <div className={`bento-box grid md:grid-cols-[240px_1fr] gap-6 items-center ${ws.featured ? "ring-2 ring-primary/40" : ""}`}>
                <a
                  href={TALLY_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-[1.5rem] overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow"
                >
                  <img
                    src={ws.preview}
                    alt={`Preview of ${ws.title} — printable GK practice ${ws.badge.toLowerCase()} for kindergarten kids`}
                    className="w-full h-auto"
                    loading="lazy"
                  />
                </a>
                <div className="text-center md:text-left">
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 rounded-full px-3 py-1">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {ws.tier}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-3 py-1 ${ws.featured ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {ws.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{ws.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-3">{ws.description}</p>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 mb-4">
                    <ListChecks className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                    {ws.topics.map((topic) => (
                      <span key={topic} className="text-xs text-muted-foreground bg-muted rounded-full px-2.5 py-0.5">
                        {topic}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6">
                      <a href={TALLY_FORM_URL} target="_blank" rel="noopener noreferrer">
                        <Download className="h-4 w-4 mr-2" aria-hidden="true" />
                        Get Free {ws.badge}
                      </a>
                    </Button>
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      PDF · {ws.pages} · Print-friendly
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-3 max-w-sm">
                    Enter your details on the next page — the {ws.badge.toLowerCase()} downloads automatically.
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
