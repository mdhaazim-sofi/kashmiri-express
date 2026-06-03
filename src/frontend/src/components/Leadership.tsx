import { Award } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";

interface Leader {
  id: number;
  initials: string;
  name: string;
  role: string;
  title: string;
  bio: string;
}

const leaders: Leader[] = [
  {
    id: 1,
    initials: "HM",
    name: "Hamnah Mudasir",
    role: "Chairman",
    title: "Chairman, H&H Associate",
    bio: "Visionary leader guiding the school's mission and strategic direction. Committed to creating an environment where every child thrives academically and personally.",
  },
  {
    id: 2,
    initials: "MH",
    name: "Muhammed Haazim Sofi",
    role: "Principal",
    title: "Principal, H&H Associate",
    bio: "Dedicated educator overseeing daily operations, curriculum development, and faculty excellence. Ensures a nurturing and stimulating learning environment for all students.",
  },
];

export default function Leadership() {
  const { ref, inView } = useInView();

  return (
    <section
      id="leadership"
      ref={ref as React.RefObject<HTMLElement>}
      data-ocid="leadership.section"
      className="py-20 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="max-w-2xl mb-14">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/15 border border-secondary/30 rounded text-secondary text-xs font-semibold uppercase tracking-widest mb-5"
          >
            School Leadership
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-display text-foreground text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight mb-4"
          >
            Meet Our Leaders
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="text-muted-foreground text-[15px] leading-relaxed"
          >
            Our school is led by experienced and passionate educators dedicated
            to nurturing young minds and building a foundation for lifelong
            success.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl">
          {leaders.map((leader, i) => (
            <motion.div
              key={leader.id}
              initial={{ opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i + 0.18 }}
              className="bg-card border border-border rounded-lg overflow-hidden hover:border-secondary/30 hover:shadow-md transition-all"
              data-ocid={`leadership.item.${i + 1}`}
            >
              <div className="flex">
                <div className="w-1 bg-secondary flex-shrink-0" />
                <div className="flex-1 p-5">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 border-2 border-secondary/25 flex items-center justify-center flex-shrink-0">
                      <span className="text-primary font-bold text-sm font-mono tracking-wide">
                        {leader.initials}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-foreground text-[15px] leading-snug truncate">
                        {leader.name}
                      </h3>
                      <span className="inline-block mt-0.5 text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 bg-primary/10 text-primary rounded">
                        {leader.role}
                      </span>
                    </div>
                  </div>

                  <p className="text-secondary text-xs font-semibold uppercase tracking-wide mb-3 flex items-center gap-1.5">
                    <Award className="w-3 h-3 flex-shrink-0" />
                    {leader.title}
                  </p>

                  <p className="text-muted-foreground text-[12.5px] leading-relaxed line-clamp-4">
                    {leader.bio}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
