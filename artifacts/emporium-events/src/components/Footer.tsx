import { scrollToSection } from "@/lib/utils";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        <div className="lg:col-span-2">
          <h3 className="text-2xl font-display font-bold mb-4">Emporium Events</h3>
          <p className="text-white/60 max-w-sm mb-6 leading-relaxed">
            Crafting premium, unforgettable events in Kolkata. We bring your vision to life with elegance and meticulous attention to detail.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-4 text-primary">Quick Links</h4>
          <ul className="space-y-3 text-white/70">
            <li><button onClick={() => scrollToSection("hero")} className="hover:text-primary transition-colors">Home</button></li>
            <li><button onClick={() => scrollToSection("about")} className="hover:text-primary transition-colors">About Us</button></li>
            <li><button onClick={() => scrollToSection("services")} className="hover:text-primary transition-colors">Services</button></li>
            <li><button onClick={() => scrollToSection("gallery")} className="hover:text-primary transition-colors">Gallery</button></li>
            <li><button onClick={() => scrollToSection("contact")} className="hover:text-primary transition-colors">Contact</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-4 text-primary">Contact</h4>
          <ul className="space-y-3 text-white/70">
            <li>+91 6291890190</li>
            <li>emporiumevents98@gmail.com</li>
            <li className="leading-relaxed">
              Badu Rd, Abdapur, Madhyamgram,<br />
              Kolkata, WB 700155
            </li>
          </ul>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-white/10 text-center text-white/40 text-sm">
        <p>&copy; {currentYear} Emporium Events. All rights reserved.</p>
      </div>
    </footer>
  );
}
