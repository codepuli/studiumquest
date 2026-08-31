import { useEffect } from "react";

const VideoSection = () => {
  useEffect(() => {
    const load = (src: string, isModule = false) => {
      if (document.querySelector(`script[src="${src}"]`)) return;
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      if (isModule) s.type = "module";
      document.head.appendChild(s);
    };
    load("https://fast.wistia.com/player.js");
    load("https://fast.wistia.com/embed/b1f6yp798l.js", true);
  }, []);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          See the Little Explorers Olympiad come alive
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground sm:text-lg">
          Watch how we turn everyday curiosity into a lifelong love for learning.
        </p>
      </div>
      <div className="overflow-hidden rounded-bento border border-border bg-card shadow-lg">
        <style>{`wistia-player[media-id='b1f6yp798l']:not(:defined) { background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/b1f6yp798l/swatch'); display: block; filter: blur(5px); padding-top: 56.25%; }`}</style>
        {/* @ts-expect-error - wistia-player is a custom element loaded via script */}
        <wistia-player media-id="b1f6yp798l" aspect="1.7777777777777777"></wistia-player>
      </div>
    </section>
  );
};

export default VideoSection;
