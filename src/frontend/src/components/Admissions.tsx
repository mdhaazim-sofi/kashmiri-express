import {
  Calendar,
  CheckCircle,
  FileText,
  Mail,
  Phone,
  UserCheck,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";

const steps = [
  {
    num: 1,
    icon: Phone,
    title: "Enquiry",
    desc: "Visit our campus or call +91 11-47514434 to learn about programs, fees, and availability.",
  },
  {
    num: 2,
    icon: FileText,
    title: "Application",
    desc: "Fill out the admission form and submit required documents at the school office.",
  },
  {
    num: 3,
    icon: UserCheck,
    title: "Assessment",
    desc: "A friendly interaction session to understand the child's readiness and interests.",
  },
  {
    num: 4,
    icon: CheckCircle,
    title: "Enrollment",
    desc: "Receive admission confirmation, pay fees, and collect the welcome kit.",
  },
];

const criteria = [
  {
    grade: "Nursery",
    age: "3 years by 31st March",
    dob: "Born before 31 Mar 2022",
  },
  {
    grade: "Class I",
    age: "5 years by 31st March",
    dob: "Born before 31 Mar 2020",
  },
  {
    grade: "Class II",
    age: "6 years by 31st March",
    dob: "Born before 31 Mar 2019",
  },
  {
    grade: "Class III",
    age: "7 years by 31st March",
    dob: "Born before 31 Mar 2018",
  },
  {
    grade: "Class IV",
    age: "8 years by 31st March",
    dob: "Born before 31 Mar 2017",
  },
  {
    grade: "Class V",
    age: "9 years by 31st March",
    dob: "Born before 31 Mar 2016",
  },
];

const dates = [
  { label: "Admission Opens", date: "1st December 2025" },
  { label: "Last Date to Apply", date: "31st March 2026" },
  { label: "Assessment Period", date: "January – March 2026" },
  { label: "Session Begins", date: "1st April 2026" },
];

export default function Admissions() {
  const { ref, inView } = useInView();

  return (
    <section
      id="admissions"
      ref={ref as React.RefObject<HTMLElement>}
      data-ocid="admissions.section"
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
            Admissions
          </div>
          <h2 className="font-display text-foreground text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight mb-4">
            Admission Information
          </h2>
          <p className="text-muted-foreground text-[15px] leading-relaxed max-w-2xl">
            Join the H&H Associate family. Learn about our admission process,
            eligibility, and important dates for the upcoming academic session.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="bg-card border border-border rounded-lg p-5 relative hover:border-secondary/30 transition-all"
              data-ocid={`admissions.step.${i + 1}`}
            >
              <div className="absolute -top-3 left-5 w-7 h-7 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-xs font-bold">
                {step.num}
              </div>
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 mt-2">
                <step.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display font-bold text-foreground text-sm mb-1.5">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-[12px] leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Age Criteria */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-5">
              <Users className="w-4 h-4 text-secondary" />
              <h3 className="font-display font-bold text-foreground text-[17px]">
                Age & Eligibility Criteria
              </h3>
            </div>
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="grid grid-cols-3 gap-0 text-[11px] font-bold uppercase tracking-wider text-foreground/70 bg-muted px-4 py-2.5 border-b border-border">
                <span>Class</span>
                <span>Age Criteria</span>
                <span>Date of Birth</span>
              </div>
              {criteria.map((c, i) => (
                <div
                  key={c.grade}
                  className={`grid grid-cols-3 gap-0 px-4 py-3 text-[13px] ${i % 2 === 0 ? "bg-background" : "bg-muted/30"}`}
                  data-ocid={`admissions.criteria.${i + 1}`}
                >
                  <span className="text-foreground font-semibold">
                    {c.grade}
                  </span>
                  <span className="text-muted-foreground">{c.age}</span>
                  <span className="text-muted-foreground">{c.dob}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Important Dates + Contact */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div>
              <div className="flex items-center gap-2 mb-5">
                <Calendar className="w-4 h-4 text-secondary" />
                <h3 className="font-display font-bold text-foreground text-[17px]">
                  Important Dates — Session 2026–27
                </h3>
              </div>
              <div className="bg-card border border-border rounded-lg divide-y divide-border">
                {dates.map((d, i) => (
                  <div
                    key={d.label}
                    className="flex items-center justify-between px-5 py-3"
                    data-ocid={`admissions.date.${i + 1}`}
                  >
                    <span className="text-foreground text-[13px] font-medium">
                      {d.label}
                    </span>
                    <span className="text-secondary font-mono font-bold text-[13px]">
                      {d.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-secondary/8 border border-secondary/25 rounded-lg p-5">
              <p className="text-foreground font-bold text-sm mb-3">
                Contact for Admissions
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
                  <Phone className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span>+91 11-47514434</span>
                </div>
                <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
                  <Mail className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span>H&HBA@RediffMail.com</span>
                </div>
                <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span>Mon–Sat, 6:10 AM – 4:20 PM</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
