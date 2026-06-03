import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useInView } from "../hooks/useInView";

export default function Contact() {
  const { ref, inView } = useInView();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      data-ocid="contact.section"
      className="py-20 bg-muted/30"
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
            Contact
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-display text-foreground text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight mb-4"
          >
            Get in Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="text-muted-foreground text-[15px] leading-relaxed"
          >
            Have questions about admissions, programs, or school life? Reach out
            to us — we are here to help.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left — Contact info cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-5"
          >
            <div
              className="bg-card border border-border rounded-lg overflow-hidden"
              data-ocid="contact.office.school"
            >
              <div className="flex items-center justify-between px-5 py-3 bg-primary border-b border-primary/20">
                <h3 className="font-display font-bold text-primary-foreground text-[14.5px]">
                  H&H Associate Primary School
                </h3>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-secondary" />
                  </div>
                  <p className="text-muted-foreground text-[13px] leading-relaxed mt-1">
                    Saket, New Delhi, India
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-secondary" />
                  </div>
                  <a
                    href="tel:+911147514434"
                    className="text-muted-foreground hover:text-secondary text-[13px] font-medium transition-colors"
                  >
                    +91 11-47514434
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-secondary" />
                  </div>
                  <a
                    href="tel:+971557711357"
                    className="text-muted-foreground hover:text-secondary text-[13px] font-medium transition-colors"
                  >
                    +971 557711357
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-secondary" />
                  </div>
                  <a
                    href="mailto:H&HBA@RediffMail.com"
                    className="text-muted-foreground hover:text-secondary text-[13px] font-medium transition-colors"
                  >
                    H&HBA@RediffMail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-secondary" />
                  </div>
                  <p className="text-muted-foreground text-[13px]">
                    6:10 AM to 4:20 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-secondary/8 border border-secondary/25 rounded-lg p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4 text-secondary" />
              </div>
              <div>
                <p className="text-foreground font-bold text-sm">
                  Admissions Enquiry
                </p>
                <p className="text-secondary font-mono font-bold text-xl">
                  +91 11-47514434
                </p>
                <p className="text-muted-foreground text-xs mt-0.5">
                  Mon–Sat, 6:10 AM – 4:20 PM
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right — Enquiry form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <div className="bg-card border border-border rounded-lg p-7">
              <h3 className="font-display font-bold text-foreground text-[17px] mb-1">
                Send an Enquiry
              </h3>
              <p className="text-muted-foreground text-[12.5px] mb-6">
                Fill in the form below and we will get back to you during office
                hours.
              </p>

              {submitted ? (
                <div
                  className="bg-primary/8 border border-primary/20 rounded-lg p-7 text-center"
                  data-ocid="contact.success_state"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-3">
                    <Send className="w-5 h-5 text-primary" />
                  </div>
                  <p className="font-semibold text-foreground text-[15px] mb-1">
                    Enquiry Submitted
                  </p>
                  <p className="text-muted-foreground text-[13px]">
                    Thank you for reaching out. We will respond during office
                    hours (Mon–Sat, 6:10 AM – 4:20 PM).
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  data-ocid="contact.form"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[12.5px] font-semibold text-foreground mb-1.5 uppercase tracking-wide"
                      >
                        Full Name <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, name: e.target.value }))
                        }
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 border border-input bg-background rounded text-[13.5px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-ring transition-colors"
                        data-ocid="contact.input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[12.5px] font-semibold text-foreground mb-1.5 uppercase tracking-wide"
                      >
                        Email <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, email: e.target.value }))
                        }
                        placeholder="your@email.com"
                        className="w-full px-3.5 py-2.5 border border-input bg-background rounded text-[13.5px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-ring transition-colors"
                        data-ocid="contact.email_input"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[12.5px] font-semibold text-foreground mb-1.5 uppercase tracking-wide"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, phone: e.target.value }))
                      }
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-3.5 py-2.5 border border-input bg-background rounded text-[13.5px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-ring transition-colors"
                      data-ocid="contact.phone_input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[12.5px] font-semibold text-foreground mb-1.5 uppercase tracking-wide"
                    >
                      Message <span className="text-destructive">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      placeholder="Describe your enquiry in detail..."
                      className="w-full px-3.5 py-2.5 border border-input bg-background rounded text-[13.5px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-ring transition-colors resize-none"
                      data-ocid="contact.message_textarea"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground font-bold py-3 rounded text-[14px] flex items-center justify-center gap-2 hover:bg-primary/90 active:scale-[0.99] transition-all cursor-pointer"
                    data-ocid="contact.submit_button"
                  >
                    <Send className="w-4 h-4" />
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
