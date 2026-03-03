import { MapPin, Mail, Phone } from "lucide-react";
import studiumLogo from "@/assets/studium-logo.png";

const Footer = () => {
  return (
    <footer id="contact" className="py-20 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Get in Touch</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4">Chat with a Quest Guide</h2>
          <p className="text-background/60 max-w-lg mx-auto">
            Have questions about registrations, programs, or products? We're here to help your child's learning quest begin.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-16 text-sm">
          <div className="flex items-center gap-2 text-background/70">
            <MapPin className="h-4 w-4 text-primary" />
            Bengaluru, India
          </div>
          <div className="flex items-center gap-2 text-background/70">
            <Mail className="h-4 w-4 text-primary" />
            hello@studiumquest.com
          </div>
          <div className="flex items-center gap-2 text-background/70">
            <Phone className="h-4 w-4 text-primary" />
            +91 94487 26549
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src={studiumLogo} alt="Studium Quest logo" className="h-7 w-7 object-contain brightness-0 invert" />
            <span className="font-bold text-lg">Studium <span style={{ fontFamily: "'Dancing Script', cursive" }} className="text-primary">Quest</span></span>
          </div>
          <p className="text-xs text-background/40">
            © {new Date().getFullYear()} Studium Quest. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
