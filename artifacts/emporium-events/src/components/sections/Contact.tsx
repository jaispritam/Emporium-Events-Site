import { FadeIn } from "@/components/FadeIn";
import { MapPin, Phone, Mail } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <FadeIn>
              <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-4 block">Get In Touch</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
                Ready to plan your next event?
              </h2>
              <p className="text-lg text-muted-foreground mb-12">
                We'd love to hear about your vision. Contact us today to schedule a consultation and let's create something beautiful together.
              </p>
            </FadeIn>

            <div className="space-y-8">
              <FadeIn delay={0.1} className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-1">Call / WhatsApp</h4>
                  <a href="tel:+916291890190" className="text-muted-foreground hover:text-primary transition-colors text-lg">
                    +91 6291890190
                  </a>
                </div>
              </FadeIn>

              <FadeIn delay={0.2} className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-1">Email Us</h4>
                  <a href="mailto:emporiumevents98@gmail.com" className="text-muted-foreground hover:text-primary transition-colors text-lg">
                    emporiumevents98@gmail.com
                  </a>
                </div>
              </FadeIn>

              <FadeIn delay={0.3} className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-1">Visit Us</h4>
                  <p className="text-muted-foreground text-lg leading-relaxed max-w-xs">
                    Badu Rd, Abdapur, Madhyamgram, <br />
                    Kolkata, West Bengal 700155, India
                  </p>
                </div>
              </FadeIn>
            </div>
            
            <FadeIn delay={0.4} className="mt-12">
               <a
                href="https://wa.me/916291890190"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg shadow-[var(--shadow-glow)] hover:bg-accent hover:-translate-y-1 transition-all duration-300"
              >
                Chat on WhatsApp
              </a>
            </FadeIn>
          </div>

          {/* Map */}
          <div className="relative h-[400px] lg:h-auto rounded-[2rem] overflow-hidden shadow-xl border border-border">
            <FadeIn delay={0.2} direction="left" className="w-full h-full">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.9388050961816!2d88.45524677508053!3d22.693306928532454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f89f417da53c29%3A0x673dbb10bd285d88!2sBadu%20Rd%2C%20Madhyamgram%2C%20Kolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1709664532981!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Emporium Events Location"
                className="grayscale-[20%] contrast-75 opacity-90"
              />
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
