import { FadeIn } from "@/components/FadeIn";
import { scrollToSection } from "@/lib/utils";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      {/* Decorative background blur */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-secondary/20 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid md:grid-cols-2 gap-12 items-center z-10">
        
        {/* Text Content */}
        <div className="order-2 md:order-1 text-center md:text-left">
          <FadeIn delay={0.1}>
            <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-4 block">
              Premium Event Management in Kolkata
            </span>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground leading-[1.1] mb-6 text-balance">
              Let's Make Your <br />
              <span className="text-primary italic">Vision</span> Come True
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.3}>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg mx-auto md:mx-0">
              We design and execute extraordinary weddings, corporate gatherings, and private celebrations tailored uniquely to you.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.4} className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <a
              href="https://wa.me/916291890190"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg shadow-[var(--shadow-glow)] hover:bg-accent hover:-translate-y-1 transition-all duration-300 text-center"
            >
              Book Now on WhatsApp
            </a>
            <button
              onClick={() => scrollToSection("gallery")}
              className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-primary text-primary rounded-full font-semibold text-lg hover:bg-primary/5 hover:-translate-y-1 transition-all duration-300"
            >
              View Our Work
            </button>
          </FadeIn>
        </div>

        {/* Image Content */}
        <div className="order-1 md:order-2 relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
          <FadeIn delay={0.3} direction="left" className="w-full h-full">
            {/* elegant wedding reception table setup */}
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1200"
              alt="Beautiful elegant event setup"
              className="w-full h-full object-cover object-center"
            />
            {/* Soft inner shadow for depth */}
            <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.1)] pointer-events-none rounded-[2rem]" />
          </FadeIn>
        </div>
        
      </div>
    </section>
  );
}
