import { BookOpen, ChevronDown, GraduationCap, Phone } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      data-ocid="hero.section"
      className="relative min-h-[90vh] flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/school-hero.dim_1400x600.jpg')",
        }}
      />

      {/* Warm teal overlay */}
      <div className="absolute inset-0 bg-primary/80" />
      {/* Gradient fade */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/75 to-primary/40" />

      {/* Amber accent stripe */}
      <div
        className="absolute top-0 right-0 w-1/3 h-full opacity-[0.06] pointer-events-none"
        style={{
          background:
            "repeating-linear-gradient(-45deg, oklch(0.72 0.16 65), oklch(0.72 0.16 65) 2px, transparent 2px, transparent 18px)",
        }}
      />

      <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary hidden lg:block" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Main Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-secondary/15 border border-secondary/40 rounded text-secondary text-xs font-semibold uppercase tracking-widest mb-6"
            >
              <GraduationCap className="w-3 h-3" />
              Primary School — Saket, New Delhi
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="font-display font-bold text-primary-foreground text-5xl md:text-6xl lg:text-[4.25rem] leading-[1.05] mb-5"
            >
              <span className="text-secondary">H&H Associate</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-primary-foreground/80 text-lg font-semibold tracking-wide italic mb-4"
            >
              Nurturing Young Minds, Building Bright Futures
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-primary-foreground/65 text-base leading-relaxed mb-8 max-w-lg"
            >
              A welcoming primary school in Saket, New Delhi, dedicated to
              providing quality education in a nurturing environment. Led by
              Chairman Hamnah Mudasir and Principal Muhammed Haazim Sofi.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <button
                type="button"
                data-ocid="hero.admissions_button"
                onClick={() => scrollTo("#admissions")}
                className="flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded font-bold text-sm hover:bg-secondary/90 active:scale-95 transition-all cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Apply for Admissions
              </button>
              <button
                type="button"
                data-ocid="hero.learn_more_button"
                onClick={() => scrollTo("#about")}
                className="flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground px-6 py-3 rounded font-semibold text-sm hover:bg-primary-foreground/10 active:scale-95 transition-all cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                Learn More
              </button>
            </motion.div>
          </div>

          {/* Right — Stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="hidden lg:grid grid-cols-2 gap-4"
          >
            {[
              { value: "2015", label: "Est. Year", sub: "Since founding" },
              { value: "350+", label: "Students", sub: "Enrolled" },
              { value: "25+", label: "Teachers", sub: "Dedicated faculty" },
              { value: "12", label: "Classes", sub: "Nursery to Class V" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
                className="bg-primary-foreground/5 border border-secondary/20 rounded-lg p-5 text-center hover:border-secondary/40 transition-colors"
              >
                <div className="text-secondary font-mono font-bold text-3xl mb-1">
                  {stat.value}
                </div>
                <div className="text-primary-foreground font-semibold text-sm">
                  {stat.label}
                </div>
                <div className="text-primary-foreground/45 text-xs mt-0.5">
                  {stat.sub}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          onClick={() => scrollTo("#about")}
          data-ocid="hero.scroll_down_button"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/40 hover:text-secondary transition-colors flex flex-col items-center gap-1 cursor-pointer"
          aria-label="Scroll to About"
        >
          <span className="text-[10px] uppercase tracking-widest font-semibold">
            Scroll
          </span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </motion.button>
      </div>
    </section>
  );
}
