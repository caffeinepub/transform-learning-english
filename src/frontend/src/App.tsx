import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  BookOpen,
  Briefcase,
  CheckCircle,
  ChevronDown,
  Globe,
  Loader2,
  Menu,
  MessageSquare,
  Plane,
  Star,
  Users,
  X,
  XCircle,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { useActor } from "./hooks/useActor";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function App() {
  const { actor } = useActor();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Contact form state
  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formCourse, setFormCourse] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formStatus, setFormStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [formError, setFormError] = useState("");

  const contactRef = useRef<HTMLElement>(null);

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) {
      setFormStatus("error");
      setFormError("Unable to connect. Please try again.");
      return;
    }
    setFormStatus("loading");
    setFormError("");
    try {
      await actor.submitEnquiry(formName, formPhone, formCourse, formMessage);
      setFormStatus("success");
      setFormName("");
      setFormPhone("");
      setFormCourse("");
      setFormMessage("");
    } catch {
      setFormStatus("error");
      setFormError("Something went wrong. Please try again.");
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen font-body">
      {/* ─── HEADER ─────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-navy-deep shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-display text-xl font-bold text-white tracking-tight leading-tight">
            Transform Learning English
          </span>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              type="button"
              data-ocid="nav.home.link"
              onClick={() => scrollToSection("home")}
              className="text-white/80 hover:text-white font-medium transition-colors duration-200 text-sm"
            >
              Home
            </button>
            <button
              type="button"
              data-ocid="nav.courses.link"
              onClick={() => scrollToSection("courses")}
              className="text-white/80 hover:text-white font-medium transition-colors duration-200 text-sm"
            >
              Courses
            </button>
            <button
              type="button"
              data-ocid="nav.about.link"
              onClick={() => scrollToSection("about")}
              className="text-white/80 hover:text-white font-medium transition-colors duration-200 text-sm"
            >
              Why Us
            </button>
            <button
              type="button"
              data-ocid="nav.contact.link"
              onClick={scrollToContact}
              className="bg-orange-brand text-white px-5 py-2 rounded font-semibold text-sm hover:bg-orange-brand-hover transition-colors duration-200 shadow-orange-glow"
            >
              Contact
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden text-white"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-navy border-t border-white/10 overflow-hidden"
            >
              <div className="flex flex-col px-6 py-4 gap-4">
                <button
                  type="button"
                  data-ocid="nav.home.link"
                  onClick={() => scrollToSection("home")}
                  className="text-white/80 hover:text-white font-medium text-left text-sm"
                >
                  Home
                </button>
                <button
                  type="button"
                  data-ocid="nav.courses.link"
                  onClick={() => scrollToSection("courses")}
                  className="text-white/80 hover:text-white font-medium text-left text-sm"
                >
                  Courses
                </button>
                <button
                  type="button"
                  data-ocid="nav.about.link"
                  onClick={() => scrollToSection("about")}
                  className="text-white/80 hover:text-white font-medium text-left text-sm"
                >
                  Why Us
                </button>
                <button
                  type="button"
                  data-ocid="nav.contact.link"
                  onClick={scrollToContact}
                  className="bg-orange-brand text-white px-5 py-2 rounded font-semibold text-sm text-center"
                >
                  Contact
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* ─── HERO ────────────────────────────────────────── */}
      <section
        id="home"
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.24 0.07 240) 0%, oklch(0.40 0.13 250) 100%)",
          minHeight: "88vh",
        }}
      >
        {/* Hero background image */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: "url(/assets/generated/hero-bg.dim_1400x600.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Decorative geometric shapes */}
        <div
          className="absolute top-0 right-0 w-96 h-96 opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.72 0.20 46) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-64 h-64 opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.72 0.20 46) 0%, transparent 70%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center py-28 md:py-40">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center gap-6"
          >
            <motion.span
              variants={fadeUp}
              custom={0}
              className="inline-flex items-center gap-2 bg-white/10 text-white/90 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full border border-white/20 backdrop-blur-sm"
            >
              <Star size={12} className="fill-current text-orange-brand" />
              Trusted by 500+ Students Across India
            </motion.span>

            <motion.h2
              variants={fadeUp}
              custom={1}
              className="font-display text-5xl md:text-7xl font-bold text-white leading-tight max-w-4xl"
            >
              Speak English{" "}
              <span className="text-orange-brand">Confidently</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-white/80 text-lg md:text-xl max-w-2xl leading-relaxed"
            >
              Practical English training for students, professionals and
              overseas job aspirants. Transform your career with communication
              skills that matter.
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={3}
              className="flex flex-col sm:flex-row gap-4 mt-4"
            >
              <button
                type="button"
                data-ocid="hero.primary_button"
                onClick={scrollToContact}
                className="bg-orange-brand text-white px-8 py-4 rounded font-bold text-lg hover:bg-orange-brand-hover transition-all duration-200 shadow-orange-glow hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              >
                Book Free Demo
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("courses")}
                className="border border-white/40 text-white px-8 py-4 rounded font-semibold text-lg hover:bg-white/10 transition-all duration-200"
              >
                Explore Courses
              </button>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 0.6, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <ChevronDown size={24} className="text-white animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ───────────────────────────────── */}
      <section id="about" className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="text-orange-brand font-semibold text-sm uppercase tracking-widest">
                Our Approach
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mt-2">
                Why Choose Us
              </h2>
              <div className="w-16 h-1 bg-orange-brand mx-auto mt-4 rounded-full" />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: MessageSquare,
                  title: "Practical Speaking",
                  desc: "Learn real life conversation skills used in everyday situations.",
                  color: "oklch(0.40 0.13 250)",
                },
                {
                  icon: Users,
                  title: "Small Batches",
                  desc: "Interactive classes with personal attention for every student.",
                  color: "oklch(0.72 0.20 46)",
                },
                {
                  icon: Zap,
                  title: "Confidence Training",
                  desc: "Improve fluency and communication with structured practice.",
                  color: "oklch(0.55 0.15 180)",
                },
                {
                  icon: Globe,
                  title: "Online & Offline",
                  desc: "Flexible learning options that fit your schedule and location.",
                  color: "oklch(0.50 0.15 280)",
                },
              ].map((feature, i) => (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  custom={i}
                  className="card-light-bg rounded-lg p-8 flex flex-col gap-4 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${feature.color}20` }}
                  >
                    <feature.icon size={24} style={{ color: feature.color }} />
                  </div>
                  <h3 className="font-display font-bold text-navy text-lg">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── OUR COURSES ─────────────────────────────────── */}
      <section id="courses" className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="text-orange-brand font-semibold text-sm uppercase tracking-widest">
                What We Offer
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mt-2">
                Our Courses
              </h2>
              <div className="w-16 h-1 bg-orange-brand mx-auto mt-4 rounded-full" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: BookOpen,
                  badge: "Beginner",
                  badgeColor: "oklch(0.55 0.15 180)",
                  title: "Spoken English Foundation",
                  desc: "Basic grammar, pronunciation and daily conversation training. Build a solid foundation to communicate naturally.",
                  features: [
                    "Phonetics & pronunciation",
                    "Daily conversation drills",
                    "Grammar fundamentals",
                    "2-month program",
                  ],
                },
                {
                  icon: Briefcase,
                  badge: "Advanced",
                  badgeColor: "oklch(0.40 0.13 250)",
                  title: "Professional English",
                  desc: "Interview preparation and workplace communication. Designed for job seekers and working professionals.",
                  features: [
                    "Interview coaching",
                    "Email & report writing",
                    "Presentation skills",
                    "Group discussion",
                  ],
                },
                {
                  icon: Plane,
                  badge: "Specialized",
                  badgeColor: "oklch(0.72 0.20 46)",
                  title: "English for Overseas Jobs",
                  desc: "Practical English for Gulf and international employment. Specialized vocabulary and situational training.",
                  features: [
                    "Gulf region English",
                    "Visa interview prep",
                    "Workplace safety vocab",
                    "Cultural communication",
                  ],
                },
              ].map((course, i) => (
                <motion.div
                  key={course.title}
                  variants={fadeUp}
                  custom={i}
                  className="course-card-bg rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col gap-5 border border-border"
                >
                  <div className="flex items-start justify-between">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${course.badgeColor}18` }}
                    >
                      <course.icon
                        size={24}
                        style={{ color: course.badgeColor }}
                      />
                    </div>
                    <span
                      className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white"
                      style={{ backgroundColor: course.badgeColor }}
                    >
                      {course.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-navy text-xl leading-snug mb-2">
                      {course.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {course.desc}
                    </p>
                  </div>
                  <ul className="flex flex-col gap-2 mt-auto">
                    {course.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm text-foreground/80"
                      >
                        <CheckCircle
                          size={14}
                          style={{ color: course.badgeColor }}
                          className="shrink-0"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="mt-2 w-full py-2.5 rounded text-sm font-semibold border-2 transition-all duration-200"
                    style={{
                      borderColor: course.badgeColor,
                      color: course.badgeColor,
                    }}
                    onMouseEnter={(e) => {
                      (
                        e.currentTarget as HTMLButtonElement
                      ).style.backgroundColor = course.badgeColor;
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "white";
                    }}
                    onMouseLeave={(e) => {
                      (
                        e.currentTarget as HTMLButtonElement
                      ).style.backgroundColor = "transparent";
                      (e.currentTarget as HTMLButtonElement).style.color =
                        course.badgeColor;
                    }}
                  >
                    Enquire Now
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ────────────────────────────────── */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="text-orange-brand font-semibold text-sm uppercase tracking-widest">
                Simple Process
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mt-2">
                How It Works
              </h2>
              <div className="w-16 h-1 bg-orange-brand mx-auto mt-4 rounded-full" />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Free Assessment",
                  desc: "Evaluate your current English level with our expert trainers.",
                },
                {
                  step: "02",
                  title: "Join the Right Batch",
                  desc: "Get placed into the batch that suits your level and schedule.",
                },
                {
                  step: "03",
                  title: "Practice & Improve",
                  desc: "Attend interactive speaking sessions with real-world scenarios.",
                },
                {
                  step: "04",
                  title: "Speak Confidently",
                  desc: "Achieve your communication goals and unlock new opportunities.",
                },
              ].map((step, i) => (
                <motion.div
                  key={step.step}
                  variants={fadeUp}
                  custom={i}
                  className="flex flex-col items-center text-center gap-4 relative"
                >
                  {/* Connector line */}
                  {i < 3 && (
                    <div className="hidden lg:block absolute top-8 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] h-px bg-border" />
                  )}
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center font-display font-bold text-xl text-white shadow-lg z-10"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.40 0.13 250), oklch(0.24 0.07 240))",
                    }}
                  >
                    {step.step}
                  </div>
                  <h3 className="font-display font-bold text-navy text-lg">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ────────────────────────────────── */}
      <section className="section-light py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="text-orange-brand font-semibold text-sm uppercase tracking-widest">
                Success Stories
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mt-2">
                What Our Students Say
              </h2>
              <div className="w-16 h-1 bg-orange-brand mx-auto mt-4 rounded-full" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  quote:
                    "The Spoken English Foundation course completely changed how I communicate. Within two months, I was speaking fluently in job interviews. Highly recommend to everyone!",
                  name: "Priya Menon",
                  location: "Kochi, Kerala",
                  course: "Spoken English Foundation",
                  stars: 5,
                },
                {
                  quote:
                    "I had been struggling with workplace communication for years. The Professional English course gave me the confidence to present ideas clearly and even lead meetings in English.",
                  name: "Rahul Sharma",
                  location: "Thrissur, Kerala",
                  course: "Professional English",
                  stars: 5,
                },
                {
                  quote:
                    "The overseas jobs course prepared me perfectly for my Gulf interview. The trainers understood exactly what employers abroad expect. I got placed within 3 weeks!",
                  name: "Mohammed Ansari",
                  location: "Kozhikode, Kerala",
                  course: "English for Overseas Jobs",
                  stars: 5,
                },
              ].map((testimonial, i) => (
                <motion.div
                  key={testimonial.name}
                  variants={fadeUp}
                  custom={i}
                  className="card-light-bg rounded-xl p-8 shadow-card flex flex-col gap-5 border border-border"
                >
                  <div className="flex gap-1">
                    {["s1", "s2", "s3", "s4", "s5"]
                      .slice(0, testimonial.stars)
                      .map((sk) => (
                        <Star
                          key={sk}
                          size={16}
                          className="fill-current text-orange-brand"
                        />
                      ))}
                  </div>
                  <blockquote className="text-foreground/80 text-sm leading-relaxed italic">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex flex-col gap-1 mt-auto pt-4 border-t border-border">
                    <span className="font-display font-bold text-navy text-base">
                      {testimonial.name}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {testimonial.location}
                    </span>
                    <span
                      className="text-xs font-semibold mt-1 px-2 py-0.5 rounded-full self-start"
                      style={{
                        backgroundColor: "oklch(0.40 0.13 250 / 0.1)",
                        color: "oklch(0.40 0.13 250)",
                      }}
                    >
                      {testimonial.course}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── CTA BANNER ──────────────────────────────────── */}
      <section
        className="py-20 md:py-28 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.40 0.13 250) 0%, oklch(0.24 0.07 240) 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, oklch(0.72 0.20 46) 0%, transparent 50%), radial-gradient(circle at 80% 50%, oklch(0.72 0.20 46) 0%, transparent 50%)",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col items-center gap-6"
          >
            <motion.h2
              variants={fadeUp}
              className="font-display text-4xl md:text-5xl font-bold text-white leading-tight"
            >
              Ready to Transform Your English?
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={1}
              className="text-white/80 text-lg max-w-xl"
            >
              Join hundreds of successful students today and start speaking with
              confidence.
            </motion.p>
            <motion.button
              type="button"
              variants={fadeUp}
              custom={2}
              data-ocid="cta.enroll.button"
              onClick={scrollToContact}
              className="bg-orange-brand text-white px-10 py-4 rounded font-bold text-lg hover:bg-orange-brand-hover transition-all duration-200 shadow-orange-glow hover:-translate-y-0.5 active:translate-y-0"
            >
              Enroll Now
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ─── CONTACT FORM ────────────────────────────────── */}
      <section
        id="contact"
        ref={contactRef}
        className="bg-white py-20 md:py-28"
      >
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={fadeUp} className="text-center mb-12">
              <span className="text-orange-brand font-semibold text-sm uppercase tracking-widest">
                Get Started
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mt-2">
                Book a Free Demo
              </h2>
              <div className="w-16 h-1 bg-orange-brand mx-auto mt-4 rounded-full" />
              <p className="text-muted-foreground mt-4 text-base">
                Fill in your details and we'll get back to you within 24 hours.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={1}
              className="bg-white rounded-2xl shadow-card border border-border p-8 md:p-12"
            >
              <AnimatePresence mode="wait">
                {formStatus === "success" ? (
                  <motion.div
                    key="success"
                    data-ocid="contact.success_state"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center gap-4 py-12 text-center"
                  >
                    <CheckCircle size={56} className="text-green-500" />
                    <h3 className="font-display text-2xl font-bold text-navy">
                      Enquiry Submitted!
                    </h3>
                    <p className="text-muted-foreground max-w-sm">
                      Thank you for your interest. Our team will reach out to
                      you within 24 hours to schedule your free demo.
                    </p>
                    <Button
                      onClick={() => setFormStatus("idle")}
                      variant="outline"
                      className="mt-4"
                    >
                      Submit Another Enquiry
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <Label
                          htmlFor="contact-name"
                          className="font-semibold text-navy text-sm"
                        >
                          Full Name <span className="text-orange-brand">*</span>
                        </Label>
                        <Input
                          id="contact-name"
                          data-ocid="contact.name.input"
                          type="text"
                          placeholder="e.g. Priya Menon"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          required
                          className="border-border focus:ring-ring"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <Label
                          htmlFor="contact-phone"
                          className="font-semibold text-navy text-sm"
                        >
                          Phone Number{" "}
                          <span className="text-orange-brand">*</span>
                        </Label>
                        <Input
                          id="contact-phone"
                          data-ocid="contact.phone.input"
                          type="tel"
                          placeholder="e.g. 9876543210"
                          value={formPhone}
                          onChange={(e) => setFormPhone(e.target.value)}
                          required
                          className="border-border focus:ring-ring"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <Label
                        htmlFor="contact-course"
                        className="font-semibold text-navy text-sm"
                      >
                        Course Interest{" "}
                        <span className="text-orange-brand">*</span>
                      </Label>
                      <Select value={formCourse} onValueChange={setFormCourse}>
                        <SelectTrigger
                          id="contact-course"
                          data-ocid="contact.course.select"
                          className="border-border"
                        >
                          <SelectValue placeholder="Select a course…" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Spoken English Foundation">
                            Spoken English Foundation
                          </SelectItem>
                          <SelectItem value="Professional English">
                            Professional English
                          </SelectItem>
                          <SelectItem value="English for Overseas Jobs">
                            English for Overseas Jobs
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <Label
                        htmlFor="contact-message"
                        className="font-semibold text-navy text-sm"
                      >
                        Message{" "}
                        <span className="text-muted-foreground font-normal">
                          (Optional)
                        </span>
                      </Label>
                      <Textarea
                        id="contact-message"
                        data-ocid="contact.message.textarea"
                        placeholder="Tell us about your current English level and goals…"
                        value={formMessage}
                        onChange={(e) => setFormMessage(e.target.value)}
                        rows={4}
                        className="border-border focus:ring-ring resize-none"
                      />
                    </div>

                    {/* Error state */}
                    <AnimatePresence>
                      {formStatus === "error" && (
                        <motion.div
                          data-ocid="contact.error_state"
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-lg px-4 py-3"
                        >
                          <XCircle
                            size={18}
                            className="text-red-500 shrink-0"
                          />
                          <span className="text-red-700 text-sm">
                            {formError ||
                              "Something went wrong. Please try again."}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <Button
                      type="submit"
                      data-ocid="contact.submit_button"
                      disabled={formStatus === "loading"}
                      className="w-full py-6 text-base font-bold rounded"
                      style={{
                        backgroundColor:
                          formStatus === "loading"
                            ? undefined
                            : "oklch(0.72 0.20 46)",
                        color: "white",
                      }}
                    >
                      {formStatus === "loading" ? (
                        <span
                          data-ocid="contact.loading_state"
                          className="flex items-center gap-2"
                        >
                          <Loader2 size={18} className="animate-spin" />
                          Sending Enquiry…
                        </span>
                      ) : (
                        "Send Enquiry"
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── FOOTER ──────────────────────────────────────── */}
      <footer className="bg-navy-deep text-white py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-display font-bold text-lg">
            Transform Learning English
          </span>
          <p className="text-white/60 text-sm text-center">
            © {currentYear} Transform Learning English. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white/70 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
