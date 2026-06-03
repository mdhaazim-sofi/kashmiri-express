import { BookOpen, Heart, Monitor, Shield } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";

const values = [
  {
    icon: BookOpen,
    title: "Experienced Faculty",
    desc: "Our teachers are passionate educators with years of experience in primary education, dedicated to bringing out the best in every child.",
  },
  {
    icon: Heart,
    title: "Holistic Learning",
    desc: "We nurture academic excellence alongside creativity, sports, and character building for well-rounded development.",
  },
  {
    icon: Shield,
    title: "Safe Environment",
    desc: "A secure, caring campus where every child feels protected, respected, and encouraged to express themselves freely.",
  },
  {
    icon: Monitor,
    title: "Modern Facilities",
    desc: "Smart classrooms, science labs, computer labs, and a well-stocked library create an inspiring learning atmosphere.",
  },
];

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      data-ocid="about.section"
      className="py-20 bg-muted/40"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Left — Mission statement */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.55 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/15 border border-secondary/30 rounded text-secondary text-xs font-semibold uppercase tracking-widest mb-5">
                About Our School
              </div>
              <h2 className="font-display font-bold text-foreground text-[clamp(1.75rem,3.5vw,2.5rem)] leading-tight mb-5">
                H&H Associate Primary School
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="border-l-4 border-l-secondary pl-5 bg-card rounded-r-lg py-5 pr-5 mb-6"
            >
              <p className="text-foreground/85 leading-relaxed text-base font-medium italic">
                "At H&H Associate, we believe every child is unique and deserves
                an environment where they can grow, learn, and discover their
                potential with confidence and joy."
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="text-muted-foreground leading-relaxed text-[15px] mb-4"
            >
              H&H Associate Primary School is located in Saket, New Delhi, and
              offers classes from Nursery through Class 5. Our school is
              committed to providing a holistic education that nurtures academic
              excellence, character development, and creative expression in
              every child.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-muted-foreground leading-relaxed text-[14px]"
            >
              Under the leadership of Chairman Hamnah Mudasir and Principal
              Muhammed Haazim Sofi, our dedicated faculty creates a warm,
              inclusive atmosphere where students feel valued, challenged, and
              inspired to achieve their best.
            </motion.p>
          </div>

          {/* Right — Value cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                className="bg-card border border-border rounded-lg p-5 shadow-sm hover:border-secondary/30 hover:shadow-md transition-all"
                data-ocid={`about.value.${i + 1}`}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-foreground font-bold text-sm mb-1.5">
                  {title}
                </h3>
                <p className="text-muted-foreground text-[12.5px] leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
