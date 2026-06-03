import {
  BookOpen,
  Calculator,
  Globe,
  Laptop,
  Paintbrush,
  PenTool,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";

const programs = [
  {
    grade: "Nursery",
    age: "3–4 years",
    focus:
      "Foundational learning through play, motor skills, and social interaction.",
    subjects: ["English", "Hindi", "Maths", "Art", "PE"],
  },
  {
    grade: "Class I",
    age: "5–6 years",
    focus:
      "Building literacy, numeracy, and curiosity through structured activities.",
    subjects: ["English", "Hindi", "Maths", "EVS", "Computer", "Art", "PE"],
  },
  {
    grade: "Class II",
    age: "6–7 years",
    focus: "Strengthening reading, writing, and problem-solving foundations.",
    subjects: ["English", "Hindi", "Maths", "EVS", "Computer", "Art", "PE"],
  },
  {
    grade: "Class III",
    age: "7–8 years",
    focus: "Introduction to Science and Social Studies as separate subjects.",
    subjects: [
      "English",
      "Hindi",
      "Maths",
      "Science",
      "Social Studies",
      "Computer",
      "Art",
      "PE",
    ],
  },
  {
    grade: "Class IV",
    age: "8–9 years",
    focus: "Deeper conceptual understanding and independent learning skills.",
    subjects: [
      "English",
      "Hindi",
      "Maths",
      "Science",
      "Social Studies",
      "Computer",
      "Art",
      "PE",
    ],
  },
  {
    grade: "Class V",
    age: "9–10 years",
    focus: "Preparation for middle school with critical thinking and projects.",
    subjects: [
      "English",
      "Hindi",
      "Maths",
      "Science",
      "Social Studies",
      "Computer",
      "Art",
      "PE",
    ],
  },
];

const subjectIcons: Record<string, React.ReactNode> = {
  English: <BookOpen className="w-3 h-3" />,
  Hindi: <PenTool className="w-3 h-3" />,
  Maths: <Calculator className="w-3 h-3" />,
  Science: <Sparkles className="w-3 h-3" />,
  "Social Studies": <Globe className="w-3 h-3" />,
  Computer: <Laptop className="w-3 h-3" />,
  Art: <Paintbrush className="w-3 h-3" />,
  PE: <Sparkles className="w-3 h-3" />,
  EVS: <Globe className="w-3 h-3" />,
};

export default function Programs() {
  const { ref, inView } = useInView();

  return (
    <section
      id="academics"
      ref={ref as React.RefObject<HTMLElement>}
      data-ocid="programs.section"
      className="py-20 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/15 border border-secondary/30 rounded text-secondary text-xs font-semibold uppercase tracking-widest mb-5">
            Academics
          </div>
          <h2 className="font-display text-foreground text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight mb-4">
            Academic Programs
          </h2>
          <p className="text-muted-foreground text-[15px] leading-relaxed max-w-2xl">
            Our curriculum is designed to foster curiosity, creativity, and a
            lifelong love of learning in every child. From Nursery through Class
            V, we provide a strong foundation across all core subjects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {programs.map((program, i) => (
            <motion.div
              key={program.grade}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className="bg-card border border-border rounded-lg overflow-hidden hover:border-secondary/30 hover:shadow-md transition-all"
              data-ocid={`programs.item.${i + 1}`}
            >
              <div className="flex">
                <div className="w-1.5 bg-secondary flex-shrink-0" />
                <div className="flex-1 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display font-bold text-foreground text-[15px]">
                      {program.grade}
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-primary/10 text-primary rounded">
                      {program.age}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-[12.5px] leading-relaxed mb-4">
                    {program.focus}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {program.subjects.map((subject) => (
                      <span
                        key={subject}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded text-[10.5px] font-semibold text-foreground/80"
                      >
                        {subjectIcons[subject]}
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
