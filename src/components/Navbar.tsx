import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import studiumLogo from "@/assets/studium-logo.png";

const navLinks = [
{ label: "Products", href: "#products" },
{ label: "Programs", href: "#programs" },
{ label: "Worksheets", href: "#worksheets" },
{ label: "Testimonials", href: "#testimonials" },
{ label: "Contact", href: "#contact" }];


const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <a href="#" className="flex items-center gap-2">
          <img alt="Studium Quest logo" className="h-9 w-9 object-contain" src="/lovable-uploads/25e16d80-1aa3-4243-83a5-589521821915.png" />
          <span className="text-xl font-bold tracking-tight text-foreground">Studium <span style={{ fontFamily: "'Dancing Script', cursive" }} className="text-primary">Quest</span></span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">

              {link.label}
            </a>
          )}
          <Button asChild className="rounded-full font-semibold text-sm">
            <a href="https://tally.so/r/2EzXZj" target="_blank" rel="noopener noreferrer">Register: Olympiad 2026</a>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen &&
      <div className="md:hidden bg-background border-b border-border px-4 pb-4 space-y-3">
          {navLinks.map((link) =>
        <a
          key={link.href}
          href={link.href}
          onClick={() => setMobileOpen(false)}
          className="block text-sm font-medium text-muted-foreground hover:text-foreground">

              {link.label}
            </a>
        )}
          <Button asChild className="w-full rounded-full font-semibold text-sm">
            <a href="https://tally.so/r/2EzXZj" target="_blank" rel="noopener noreferrer">Register: Olympiad 2026</a>
          </Button>
        </div>
      }
    </nav>);

};

export default Navbar;