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
