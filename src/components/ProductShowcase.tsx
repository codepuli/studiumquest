import { useRef, useState, MouseEvent } from "react";
import { FadeInSection } from "@/hooks/use-fade-in";
import { BookOpen, Sparkles } from "lucide-react";

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(`perspective(600px) rotateY(${x * 15}deg) rotateX(${-y * 15}deg) scale(1.03)`);
  };

  const handleLeave = () => setTransform("");

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`transition-transform duration-200 ease-out ${className}`}
      style={{ transform }}
    >
      {children}
    </div>
  );
}

const products = [
  {
    title: "GK Flash Cards",
    description: "Collectible cards packed with fascinating facts about world wonders, science, history, and nature. Perfect for play-based learning.",
    icon: Sparkles,
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "Activity Books",
    description: "Curated workbooks with puzzles, quizzes, and creative challenges that build knowledge and critical thinking skills.",
    icon: BookOpen,
    color: "from-explorer/20 to-explorer/5",
  },
];

const ProductShowcase = () => {
  return (
    <section id="products" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <FadeInSection className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">The Studium Collection</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-4">Screen-Free Collectible Wisdom</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Learning products designed to spark curiosity away from screens — through play, discovery, and collection.
          </p>
        </FadeInSection>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {products.map((product) => (
            <FadeInSection key={product.title}>
              <TiltCard className="bento-box h-full cursor-default">
                <div className={`w-full h-40 sm:h-48 rounded-[1.5rem] bg-gradient-to-br ${product.color} flex items-center justify-center mb-6`}>
                  <product.icon className="h-12 w-12 sm:h-16 sm:w-16 text-primary/60" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{product.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>
              </TiltCard>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
