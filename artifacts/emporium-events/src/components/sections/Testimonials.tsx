import { FadeIn } from "@/components/FadeIn";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya & Rahul",
    event: "Wedding Reception",
    text: "Emporium Events made our dream wedding a reality. The attention to detail in the floral arrangements and lighting was beyond what we imagined. Truly a premium experience.",
    rating: 5,
  },
  {
    name: "Sneha Das",
    event: "Anniversary Party",
    text: "We hired them for our 25th anniversary. The team was so professional, and the decor was incredibly elegant. All our guests were mesmerized. Highly recommended in Kolkata!",
    rating: 5,
  },
  {
    name: "Arun Banerjee",
    event: "Corporate Gala",
    text: "Flawless execution. They handled our annual corporate event with 500+ attendees smoothly. The aesthetic was clean, modern, and exactly on brand.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
              Words of Love
            </h2>
            <p className="text-lg text-muted-foreground">
              Don't just take our word for it. Here is what our clients have to say about their Emporium experience.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <FadeIn key={index} delay={index * 0.15} direction="up">
              <div className="bg-white p-8 rounded-3xl shadow-[var(--shadow-soft)] border border-card-border h-full flex flex-col">
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-lg text-foreground italic mb-8 flex-grow">
                  "{t.text}"
                </p>
                <div className="mt-auto">
                  <h4 className="font-bold text-foreground">{t.name}</h4>
                  <p className="text-sm text-primary font-medium">{t.event}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}
