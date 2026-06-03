import { X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useInView } from "../hooks/useInView";

const galleryItems = [
  {
    id: 1,
    label: "Annual Day",
    color: "bg-primary/20",
    accent: "bg-primary/40",
  },
  {
    id: 2,
    label: "Sports Day",
    color: "bg-secondary/20",
    accent: "bg-secondary/40",
  },
  {
    id: 3,
    label: "Science Fair",
    color: "bg-primary/15",
    accent: "bg-primary/35",
  },
  {
    id: 4,
    label: "Cultural Fest",
    color: "bg-secondary/15",
    accent: "bg-secondary/35",
  },
  {
    id: 5,
    label: "Art Exhibition",
    color: "bg-primary/25",
    accent: "bg-primary/45",
  },
  {
    id: 6,
    label: "Graduation",
    color: "bg-secondary/25",
    accent: "bg-secondary/45",
  },
];

export default function Gallery() {
  const { ref, inView } = useInView();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const openItem = galleryItems.find((i) => i.id === lightbox);

  return (
    <section
      id="gallery"
      ref={ref as React.RefObject<HTMLElement>}
      data-ocid="gallery.section"
      className="py-20 bg-muted/30"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/15 border border-secondary/30 rounded text-secondary text-xs font-semibold uppercase tracking-widest mb-5">
            Gallery
          </div>
          <h2 className="font-display text-foreground text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight mb-4">
            School Gallery
          </h2>
          <p className="text-muted-foreground text-[15px] leading-relaxed max-w-2xl">
            Glimpses of life at H&H Associate — classrooms, events, and
            celebrations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className={`${item.color} border border-border rounded-lg overflow-hidden cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all group`}
              onClick={() => setLightbox(item.id)}
              data-ocid={`gallery.item.${i + 1}`}
            >
              <div
                className={`h-48 ${item.accent} flex items-center justify-center relative`}
              >
                <span className="text-foreground/30 font-display font-bold text-4xl select-none">
                  {item.label[0]}
                </span>
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors" />
              </div>
              <div className="p-4">
                <h3 className="font-display font-bold text-foreground text-sm">
                  {item.label}
                </h3>
                <p className="text-muted-foreground text-[11px] mt-0.5">
                  Click to view
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox !== null && openItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
          onClick={() => setLightbox(null)}
          onKeyDown={(e) => e.key === "Escape" && setLightbox(null)}
          role="presentation"
          data-ocid="gallery.lightbox"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="bg-card border border-border rounded-xl overflow-hidden max-w-2xl w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`h-64 sm:h-80 ${openItem.accent} flex items-center justify-center relative`}
            >
              <span className="text-foreground/20 font-display font-bold text-7xl select-none">
                {openItem.label[0]}
              </span>
            </div>
            <div className="p-6 flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-foreground text-lg">
                  {openItem.label}
                </h3>
                <p className="text-muted-foreground text-[13px] mt-0.5">
                  H&H Associate Primary School — Saket, New Delhi
                </p>
              </div>
              <button
                type="button"
                data-ocid="gallery.lightbox_close_button"
                onClick={() => setLightbox(null)}
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
