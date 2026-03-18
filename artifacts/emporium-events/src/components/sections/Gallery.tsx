import { FadeIn } from "@/components/FadeIn";

const photos = [
  {
    // elegant table setting with warm lighting
    url: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800",
    alt: "Table setting",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    // outdoor fairy lights event setup
    url: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&q=80&w=800",
    alt: "Fairy lights setup",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    // wedding stage decoration
    url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800",
    alt: "Stage decoration",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    // detailed event cake and dessert setup
    url: "https://images.unsplash.com/photo-1535295972055-1c762f4483e5?auto=format&fit=crop&q=80&w=800",
    alt: "Dessert setup",
    className: "md:col-span-1 md:row-span-2",
  },
  {
    // close up of wedding rings or details
    url: "https://images.unsplash.com/photo-1530103862676-de889ca47eb4?auto=format&fit=crop&q=80&w=800",
    alt: "Event details",
    className: "md:col-span-2 md:row-span-1",
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                Captured Memories
              </h2>
              <p className="text-lg text-muted-foreground">
                A glimpse into the magical worlds we've created for our clients.
              </p>
            </FadeIn>
          </div>
          <FadeIn delay={0.2} direction="left">
             <a
              href="https://wa.me/916291890190"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex px-6 py-3 bg-secondary/30 text-foreground rounded-full font-medium hover:bg-secondary hover:text-secondary-foreground transition-colors duration-200"
            >
              Discuss Your Vision
            </a>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {photos.map((photo, index) => (
            <FadeIn 
              key={index} 
              delay={index * 0.1} 
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${photo.className}`}
            >
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
              <img
                src={photo.url}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}
