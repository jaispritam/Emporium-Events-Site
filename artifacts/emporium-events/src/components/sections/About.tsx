import { FadeIn } from "@/components/FadeIn";

export function About() {
  const stats = [
    { label: "Years Experience", value: "5+" },
    { label: "Events Completed", value: "200+" },
    { label: "Happy Clients", value: "100%" },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
            <FadeIn>
              <div className="aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden">
                {/* floral wedding decoration detail */}
                <img
                  src="https://pixabay.com/get/g17e2bb7ac0d7b559446dfaafc53f3d7b2331148ac34d3bdc9b440958acb5ebb37f3f00debecf08a6a13b29208d50c7c2147a5ec7a7a90d9227ec47b12d4f0c53_1280.jpg"
                  alt="Floral event details"
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeIn>
            
            {/* Floating decorative element */}
            <FadeIn delay={0.3} direction="up" className="absolute -bottom-8 -right-8 bg-background p-6 rounded-2xl shadow-xl border border-border hidden md:block max-w-[240px]">
              <p className="font-display italic text-2xl text-primary mb-2">"Perfection in every detail"</p>
              <p className="text-sm text-muted-foreground">— The Emporium Promise</p>
            </FadeIn>
          </div>

          <div>
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
                Creating Unforgettable <br className="hidden md:block"/>Moments Since Day One.
              </h2>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Based in the heart of Kolkata, Emporium Events brings a fresh, creative, and meticulous approach to event planning. We believe that every celebration should reflect the unique personality and vision of our clients.
              </p>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                From intimate birthday gatherings to grand, opulent weddings, our dedicated team handles everything with unmatched professionalism, ensuring your special day is flawless, stress-free, and truly memorable.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center sm:text-left">
                    <p className="text-3xl md:text-4xl font-display font-bold text-primary mb-2">
                      {stat.value}
                    </p>
                    <p className="text-sm font-medium text-foreground uppercase tracking-wider">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
