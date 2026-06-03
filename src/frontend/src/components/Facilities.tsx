import {
  BookOpen,
  Coffee,
  HeartPulse,
  Laptop,
  School,
  Trophy,
} from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";

const facilities = [
  {
    icon: School,
    title: "Smart Classrooms",
    desc: "Spacious, well-ventilated classrooms equipped with interactive smart boards and modern teaching aids for engaging lessons.",
    color: "bg-primary/10 text-primary border-primary/20",
  },
  {
    icon: BookOpen,
    title: "Library",
    desc: "A well-stocked library with age-appropriate books, storybooks, encyclopedias, and digital reading resources for every child.",
    color: "bg-secondary/10 text-secondary border-secondary/20",
  },
  {
    icon: Laptop,
    title: "Computer Lab",
    desc: "A modern computer lab with child-friendly systems, educational software, and supervised internet access for digital literacy.",
    color: "bg-primary/10 text-primary border-primary/20",
  },
  {
    icon: Trophy,
    title: "Sports Grounds",
    desc: "Safe outdoor play areas and indoor sports facilities for physical education, team games, and annual sports events.",
    color: "bg-secondary/10 text-secondary border-secondary/20",
  },
  {
    icon: Coffee,
    title: "Cafeteria",
    desc: "A hygienic cafeteria serving nutritious, balanced meals and snacks prepared under strict quality standards.",
    color: "bg-primary/10 text-primary border-primary/20",
  },
  {
    icon: HeartPulse,
    title: "Medical Room",
    desc: "A fully equipped medical room with a trained nurse on campus to handle first aid and routine health check-ups.",
    color: "bg-secondary/10 text-secondary border-secondary/20",
  },
];

export default function Facilities() {
  const { ref, inView } = useInView();

  return (
    <section
      id="facilities"
      ref={ref as React.RefObject<HTMLElement>}
      data-ocid="facilities.section"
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
            Facilities
          </div>
          <h2 className="font-display text-foreground text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight mb-4">
            School Facilities
          </h2>
          <p className="text-muted-foreground text-[15px] leading-relaxed max-w-2xl">
            Modern, safe, and inspiring spaces that support holistic development
            and joyful learning.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {facilities.map(({ icon: Icon, title, desc, color }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className="bg-card border border-border rounded-lg p-6 hover:-translate-y-1 hover:shadow-lg transition-all cursor-default"
              data-ocid={`facilities.item.${i + 1}`}
            >
              <div
                className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 ${color}`}
              >
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-foreground text-[15px] mb-2">
                {title}
              </h3>
              <p className="text-muted-foreground text-[12.5px] leading-relaxed">
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
