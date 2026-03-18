import { FadeIn } from "@/components/FadeIn";
import { Gem, PartyPopper, GlassWater, Briefcase } from "lucide-react";

const services = [
  {
    title: "Wedding Decoration",
    description: "Elegant, bespoke designs that transform venues into magical settings for your special day.",
    icon: Gem,
    delay: 0.1,
  },
  {
    title: "Birthday Events",
    description: "Creative themes and joyful setups for birthdays of all ages, making every year count.",
    icon: PartyPopper,
    delay: 0.2,
  },
  {
    title: "Anniversary",
    description: "Romantic and sophisticated arrangements to celebrate milestones of love and togetherness.",
    icon: GlassWater,
    delay: 0.3,
  },
  {
    title: "Corporate Events",
    description: "Professional, seamless execution for galas, product launches, and company celebrations.",
    icon: Briefcase,
    delay: 0.4,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-4 block">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
              Services We Offer
            </h2>
            <p className="text-lg text-muted-foreground">
              We specialize in curating tailored experiences across a wide spectrum of events, bringing creativity and precision to everything we do.
            </p>
          </FadeIn>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <FadeIn key={index} delay={service.delay} direction="up" className="h-full">
              <div className="h-full bg-card rounded-3xl p-8 shadow-[var(--shadow-soft)] border border-card-border hover:shadow-xl hover:-translate-y-2 hover:border-primary/30 transition-all duration-300 group flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground text-primary transition-colors duration-300">
                  <service.icon className="w-8 h-8" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}
