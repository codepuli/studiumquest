import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import hero640 from "@/assets/le-hero-640.webp";
import hero960 from "@/assets/le-hero-960.webp";
import hero1280 from "@/assets/le-hero-1280.webp";
import heroJpg from "@/assets/le-hero-1280.jpg";
import banner640 from "@/assets/banner-640.webp";
import banner960 from "@/assets/banner-960.webp";
import banner1280 from "@/assets/banner-1280.webp";
import bannerJpg from "@/assets/workbook-launch-banner.jpg";

const REGISTRATION_URL = "https://tally.so/r/2EzXZj";

const slides = [
  {
    key: "register",
    href: REGISTRATION_URL,
    alt: "Kindergarten children exploring a Studium Quest activity book together — register for the Little Explorers Olympiad",
    srcSet: `${hero640} 640w, ${hero960} 960w, ${hero1280} 1280w`,
    src: heroJpg,
    width: 1408,
    height: 768,
    isPicture: true,
  },
  {
    key: "launching",
    href: "#worksheets",
    alt: "A smiling kindergarten girl holding the Little Explorers Workbook for Kindergarten — printed workbooks launching soon from Studium Quest",
    srcSet: `${banner640} 640w, ${banner960} 960w, ${banner1280} 1280w`,
    src: bannerJpg,
    width: 1600,
    height: 912,
    isPicture: false,
  },
];

const HeroCarousel = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setActive((prev) => (prev + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div
      className="mt-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative grid aspect-video overflow-hidden rounded-[32px] border border-border shadow-xl">
        {slides.map((slide, i) => (
          <a
            key={slide.key}
            href={slide.href}
            target={slide.href.startsWith("http") ? "_blank" : undefined}
            rel={slide.href.startsWith("http") ? "noopener noreferrer" : undefined}
            aria-hidden={i !== active}
            tabIndex={i === active ? 0 : -1}
            className={`col-start-1 row-start-1 block transition-opacity duration-700 ${
              i === active ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <picture>
              <source type="image/webp" srcSet={slide.srcSet} sizes="(max-width: 768px) 100vw, 768px" />
              <img
                src={slide.src}
                width={slide.width}
                height={slide.height}
                alt={slide.alt}
                className="h-full w-full object-cover"
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                decoding="async"
              />
            </picture>
          </a>
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-5">
        {slides.map((slide, i) => (
          <button
            key={slide.key}
            onClick={() => setActive(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === active ? "w-6 bg-primary" : "w-2.5 bg-border hover:bg-muted-foreground/40"
            }`}
            aria-label={slide.key === "register" ? "Show registration banner" : "Show launching soon banner"}
          />
        ))}
      </div>
    </div>
  );
};


const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center dot-grid pt-16">
      <div className="container mx-auto px-4 py-20 text-center max-w-3xl">
        <a
          href={REGISTRATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-explorer/30 bg-explorer/10 px-4 py-2 mb-6 text-xs sm:text-sm font-semibold text-explorer hover:bg-explorer/20 transition-colors"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-explorer opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-explorer" />
          </span>
          Little Explorers 2026 Olympiad registrations are LIVE
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-tight mb-6">
          India's First GK Olympiad{" "}
          <span className="text-primary">for Kids</span>
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground/80 mb-4">
          Where Curiosity Meets Excellence.
        </p>
        <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Screen-free learning with collectible flash cards and activity books for Nursery to Grade 5.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button asChild size="lg" className="rounded-full text-sm sm:text-base font-semibold px-6 sm:px-8 gap-2 w-full sm:w-auto">
            <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">
              <Sparkles className="h-4 w-4" />
              Register for Little Explorers 2026
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full text-sm sm:text-base font-semibold px-6 sm:px-8 w-full sm:w-auto">
            <a href="#contact">Learn more about Olympiads 2026</a>
          </Button>
        </div>

        <a
          href={REGISTRATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-12 block overflow-hidden rounded-[32px] border border-border shadow-xl transition-transform duration-300 hover:scale-[1.01]"
        >
          <picture>
            <source
              type="image/webp"
              srcSet={`${hero640} 640w, ${hero960} 960w, ${hero1280} 1280w`}
              sizes="(max-width: 768px) 100vw, 768px"
            />
            <img
              src={heroJpg}
              width={1408}
              height={768}
              alt="Kindergarten children exploring a Studium Quest activity book together — register for the Little Explorers Olympiad"
              className="w-full h-auto"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </a>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button asChild size="lg" className="rounded-full text-sm sm:text-base font-semibold px-6 sm:px-8 gap-2 w-full sm:w-auto">
            <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">
              <Sparkles className="h-4 w-4" />
              Register for Little Explorers 2026
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Limited slots for the 2026 edition. Register now to secure your child's place.
        </p>


      </div>
    </section>
  );
};

export default Hero;
