import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Briefcase, FileText, Brain, CalendarCheck, ArrowRight, Github, Linkedin, Mail, Sparkles, Zap, Shield, BarChart3 } from "lucide-react";

const features = [
  { icon: Briefcase, title: "Track Applications", desc: "Organize and monitor every job application in one sleek dashboard.", color: "primary" },
  { icon: Brain, title: "AI Resume Analysis", desc: "Get instant ATS scores and actionable feedback on your resume.", color: "accent" },
  { icon: FileText, title: "Cover Letter Generator", desc: "Generate tailored cover letters with AI in seconds.", color: "primary" },
  { icon: CalendarCheck, title: "Interview Reminders", desc: "Never miss an interview with smart scheduling and alerts.", color: "accent" },
];

const stats = [
  { value: "10K+", label: "Active Users" },
  { value: "50K+", label: "Applications Tracked" },
  { value: "92%", label: "Interview Success" },
  { value: "4.9/5", label: "User Rating" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] } }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 glass-strong">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="text-lg font-bold tracking-tight flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center glow-subtle">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <span className="gradient-text">AI</span> <span>Job Tracker</span>
          </Link>
          <div className="flex gap-3">
            <Button variant="ghost" asChild className="font-medium"><Link to="/login">Login</Link></Button>
            <Button asChild className="glow-subtle font-medium"><Link to="/signup">Get Started</Link></Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-36 pb-28 px-6">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px]" />
          <div className="absolute top-40 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px]" />
          <div className="absolute top-60 left-1/2 w-[300px] h-[300px] rounded-full bg-primary/3 blur-[80px]" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative">
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-10 animate-pulse-glow">
              <Zap className="w-3.5 h-3.5 text-primary" />
              <span className="text-foreground/80">AI-Powered Job Search Platform</span>
              <ArrowRight className="w-3 h-3 text-muted-foreground" />
            </div>
          </motion.div>

          <motion.h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] mb-8"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            Track, Optimize,{" "}
            <br className="hidden sm:block" />
            and <span className="gradient-text">Land Your</span>
            <br className="hidden sm:block" />
            <span className="gradient-text">Dream Job</span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.6 }}
          >
            The intelligent job tracking platform with AI-powered resume analysis,
            cover letter generation, and interview management — all in one place.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.6 }}
          >
            <Button size="lg" className="gap-2 text-base h-13 px-8 glow font-semibold" asChild>
              <Link to="/signup">Start for Free <ArrowRight className="w-4 h-4" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="text-base h-13 px-8 glass font-medium" asChild>
              <Link to="/login">Sign In</Link>
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-3xl mx-auto"
            initial="hidden" animate="visible" variants={stagger}
          >
            {stats.map((s, i) => (
              <motion.div key={s.label} variants={fadeUp} custom={i + 4} className="text-center">
                <p className="text-3xl font-bold gradient-text">{s.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-28 px-6 relative section-fade">
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-20" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
              <Shield className="w-3.5 h-3.5" /> Features
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-5">
              Everything you need to
              <br />
              <span className="gradient-text">land your next role</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto text-lg">
              Powerful tools designed to streamline your job search from start to finish.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="group card-interactive rounded-2xl p-7"
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 ${
                  f.color === "accent" ? "bg-accent/10 group-hover:bg-accent/20 group-hover:shadow-lg group-hover:shadow-accent/10" : "bg-primary/10 group-hover:bg-primary/20 group-hover:shadow-lg group-hover:shadow-primary/10"
                }`}>
                  <f.icon className={`w-7 h-7 ${f.color === "accent" ? "text-accent" : "text-primary"}`} />
                </div>
                <h3 className="font-bold text-lg mb-2.5">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-28 px-6 relative">
        <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
        <div className="max-w-5xl mx-auto relative">
          <motion.div className="text-center mb-20" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <BarChart3 className="w-3.5 h-3.5" /> How It Works
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Three simple steps to <span className="gradient-text">success</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Sign Up", desc: "Create your free account in seconds. No credit card required." },
              { step: "02", title: "Track & Optimize", desc: "Add your applications, upload your resume, and get AI-powered insights." },
              { step: "03", title: "Land the Job", desc: "Use data-driven strategies to ace interviews and secure your dream role." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                className="text-center"
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <div className="w-16 h-16 rounded-2xl glass mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl font-bold gradient-text">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="relative p-14 sm:p-20 rounded-3xl overflow-hidden text-center"
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          >
            {/* CTA background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-card to-accent/10" />
            <div className="absolute inset-0 border border-primary/20 rounded-3xl" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

            <div className="relative z-10">
              <motion.div className="animate-float inline-block mb-8">
                <div className="w-16 h-16 rounded-2xl bg-primary/15 flex items-center justify-center mx-auto glow">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
              </motion.div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 tracking-tight">
                Ready to supercharge
                <br />
                your <span className="gradient-text">job search?</span>
              </h2>
              <p className="text-muted-foreground mb-10 text-lg max-w-lg mx-auto">
                Join thousands of job seekers using AI to land their dream roles faster.
              </p>
              <Button size="lg" className="gap-2 h-13 px-10 text-base font-semibold glow" asChild>
                <Link to="/signup">Get Started Free <ArrowRight className="w-4 h-4" /></Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-14 px-6 section-fade">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
            </div>
            <span className="text-sm font-semibold"><span className="gradient-text">AI</span> Job Tracker</span>
          </div>
          <span className="text-sm text-muted-foreground">© 2026 AI Job Tracker. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="w-9 h-9 rounded-lg bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all"><Github className="w-4 h-4" /></a>
            <a href="#" className="w-9 h-9 rounded-lg bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all"><Linkedin className="w-4 h-4" /></a>
            <a href="#" className="w-9 h-9 rounded-lg bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all"><Mail className="w-4 h-4" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
