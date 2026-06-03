import { CalendarDays, Clock, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";

const upcoming = [
  {
    date: "15",
    month: "Aug",
    title: "Independence Day Celebration",
    desc: "Flag hoisting, patriotic songs, and cultural performances by students.",
    time: "8:00 AM – 11:00 AM",
    venue: "School Assembly Ground",
  },
  {
    date: "05",
    month: "Sep",
    title: "Teachers' Day",
    desc: "Students honour their teachers with performances, cards, and gratitude.",
    time: "9:00 AM – 1:00 PM",
    venue: "School Auditorium",
  },
  {
    date: "20",
    month: "Nov",
    title: "Children's Day & Annual Sports",
    desc: "A day of fun races, team games, and prizes for every participant.",
    time: "8:30 AM – 2:00 PM",
    venue: "Sports Ground",
  },
  {
    date: "15",
    month: "Dec",
    title: "Annual Day & Prize Distribution",
    desc: "The grand finale of the year — performances, awards, and celebrations.",
    time: "5:00 PM – 8:00 PM",
    venue: "School Auditorium",
  },
];

const past = [
  {
    title: "Science Fair 2025",
    desc: "Students showcased innovative projects on renewable energy and robotics.",
    month: "Feb",
  },
  {
    title: "Art Exhibition",
    desc: "A vibrant display of paintings, crafts, and sculptures by young artists.",
    month: "Jan",
  },
  {
    title: "Winter Carnival",
    desc: "Games, food stalls, and performances brought the whole school together.",
    month: "Dec",
  },
];

export default function Events() {
  const { ref, inView } = useInView();

  return (
    <section
      id="events"
      ref={ref as React.RefObject<HTMLElement>}
      data-ocid="events.section"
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
            Events
          </div>
          <h2 className="font-display text-foreground text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight mb-4">
            School Events
          </h2>
          <p className="text-muted-foreground text-[15px] leading-relaxed max-w-2xl">
            Stay updated with the latest happenings, celebrations, and
            activities at H&H Associate.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upcoming Events */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display font-bold text-foreground text-[15px] mb-4 flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-secondary" />
              Upcoming Events
            </h3>
            {upcoming.map((event, i) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, x: -16 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                className="bg-card border border-border rounded-lg p-5 flex gap-4 hover:border-secondary/30 transition-all"
                data-ocid={`events.upcoming.${i + 1}`}
              >
                <div className="w-14 h-14 rounded-lg bg-primary/10 border border-primary/20 flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-primary font-mono font-bold text-lg leading-none">
                    {event.date}
                  </span>
                  <span className="text-primary/70 text-[10px] font-bold uppercase tracking-wider">
                    {event.month}
                  </span>
                </div>
                <div className="min-w-0">
                  <h4 className="font-display font-bold text-foreground text-[14px] mb-1">
                    {event.title}
                  </h4>
                  <p className="text-muted-foreground text-[12.5px] leading-relaxed mb-2">
                    {event.desc}
                  </p>
                  <div className="flex flex-wrap gap-3 text-[11px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-secondary" />
                      {event.time}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-secondary" />
                      {event.venue}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Past Events */}
          <div>
            <h3 className="font-display font-bold text-foreground text-[15px] mb-4 flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-secondary" />
              Past Highlights
            </h3>
            <div className="space-y-4">
              {past.map((event, i) => (
                <motion.div
                  key={event.title}
                  initial={{ opacity: 0, x: 16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                  className="bg-muted/40 border border-border rounded-lg p-4 hover:border-secondary/20 transition-all"
                  data-ocid={`events.past.${i + 1}`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-secondary bg-secondary/10 px-2 py-0.5 rounded">
                    {event.month} 2025
                  </span>
                  <h4 className="font-display font-bold text-foreground text-[13px] mt-2 mb-1">
                    {event.title}
                  </h4>
                  <p className="text-muted-foreground text-[12px] leading-relaxed">
                    {event.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
