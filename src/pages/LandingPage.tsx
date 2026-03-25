import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Database, Bot, BarChart3, Shield, Zap, ArrowRight,
  Code2, Table2, Sparkles, Search, Lock, Users, ChevronRight, Play,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const features = [
  {
    icon: Database,
    title: "Connect Any MongoDB",
    description: "Securely connect to any MongoDB instance via URI. Browse databases, collections, and documents effortlessly.",
  },
  {
    icon: Bot,
    title: "AI-Powered Queries",
    description: "Describe what you need in plain English. Our AI agents generate optimized MongoDB queries instantly.",
  },
  {
    icon: BarChart3,
    title: "Smart Visualizations",
    description: "Automatically detect aggregation patterns and render beautiful charts — bar, pie, and more.",
  },
  {
    icon: Shield,
    title: "Security First",
    description: "Built-in query validation blocks unsafe operators like $where and $function. Your data stays protected.",
  },
  {
    icon: Zap,
    title: "Multi-Agent System",
    description: "Planner, Query Generator, Validator, and Insight Generator work together for accurate results.",
  },
  {
    icon: Code2,
    title: "Query Editor",
    description: "Full-featured query editor with syntax highlighting, history, and one-click execution.",
  },
];

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: ["5 queries/day", "1 database connection", "Basic AI assistance", "Table & JSON views"],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    features: ["Unlimited queries", "10 connections", "Advanced AI agents", "Chart visualizations", "Query history", "Priority support"],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$79",
    period: "/month",
    features: ["Everything in Pro", "Unlimited connections", "Multi-user access", "Webhooks & n8n", "SSO / SAML", "Dedicated support"],
    cta: "Contact Sales",
    highlighted: false,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-14">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-ai flex items-center justify-center">
              <Database className="w-4 h-4 text-background" />
            </div>
            <span className="text-base font-bold text-foreground">MongoAI</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
            <a href="#agents" className="hover:text-foreground transition-colors">AI Agents</a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/login?signup=true"
              className="text-sm px-4 py-1.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-14">
        <div className="absolute inset-0 overflow-hidden">
          <img src={heroBg} alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>
        <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-xs text-primary mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              AI-Powered MongoDB Explorer
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-5">
              Query MongoDB with{" "}
              <span className="bg-gradient-to-r from-primary to-ai-purple bg-clip-text text-transparent">
                AI Superpowers
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
              Connect your database, explore collections visually, and let AI agents generate
              optimized queries, insights, and charts — all from a single interface.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link
                to="/login?signup=true"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg gradient-ai text-background font-semibold text-sm hover:opacity-90 transition-opacity glow-primary"
              >
                Start for Free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-sm text-foreground font-medium hover:bg-muted transition-colors"
              >
                <Play className="w-4 h-4" />
                Live Demo
              </Link>
            </div>
          </motion.div>

          {/* Screenshot preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-16 rounded-xl border border-border overflow-hidden shadow-2xl shadow-primary/5"
          >
            <div className="bg-card border-b border-border px-4 py-2 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-warning/60" />
                <div className="w-3 h-3 rounded-full bg-success/60" />
              </div>
              <span className="text-[10px] text-muted-foreground font-mono ml-2">MongoAI — ecommerce_prod</span>
            </div>
            <div className="bg-muted/20 p-6 grid grid-cols-3 gap-3 text-left">
              <div className="bg-card rounded-lg border border-border p-3 space-y-2">
                <div className="flex items-center gap-1.5 text-xs text-primary font-medium">
                  <Database className="w-3.5 h-3.5" /> Collections
                </div>
                {["users", "orders", "products"].map((c) => (
                  <div key={c} className="flex items-center gap-2 text-xs text-muted-foreground pl-2">
                    <Table2 className="w-3 h-3" /> {c}
                  </div>
                ))}
              </div>
              <div className="bg-card rounded-lg border border-border p-3 space-y-2">
                <div className="flex items-center gap-1.5 text-xs text-foreground font-medium">
                  <Code2 className="w-3.5 h-3.5 text-primary" /> Query Editor
                </div>
                <div className="bg-code-bg rounded p-2 font-mono text-[10px] text-primary">
                  db.users.find({"{"} plan: "pro" {"}"})
                </div>
                <div className="text-[10px] text-muted-foreground">8,432 results • 23ms</div>
              </div>
              <div className="bg-card rounded-lg border border-border p-3 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-medium">
                  <Bot className="w-3.5 h-3.5 text-ai-purple" />
                  <span className="text-ai-purple">AI Chat</span>
                </div>
                <div className="text-[10px] text-muted-foreground">"Show users by plan"</div>
                <div className="flex gap-1">
                  {["Free", "Pro", "Team"].map((p) => (
                    <div key={p} className="flex-1 bg-primary/20 rounded text-[8px] text-center py-1 text-primary">{p}</div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to{" "}
              <span className="text-primary">Master MongoDB</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A complete toolkit for exploring, querying, and visualizing your MongoDB data.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="group bg-card border border-border rounded-xl p-6 hover:border-primary/30 hover:glow-primary transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Agents */}
      <section id="agents" className="py-24 px-6 bg-muted/20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Multi-Agent{" "}
              <span className="bg-gradient-to-r from-primary to-ai-purple bg-clip-text text-transparent">
                AI System
              </span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Four specialized agents collaborate to deliver accurate, safe, and insightful query results.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon: Search, title: "Planner Agent", desc: "Detects user intent and determines the optimal query strategy.", color: "text-primary" },
              { icon: Code2, title: "Query Generator", desc: "Builds optimized MongoDB queries from natural language descriptions.", color: "text-ai-purple" },
              { icon: Shield, title: "Validator Agent", desc: "Checks queries for unsafe operators and injection patterns before execution.", color: "text-warning" },
              { icon: Sparkles, title: "Insight Generator", desc: "Analyzes results and produces charts, summaries, and actionable suggestions.", color: "text-success" },
            ].map((agent, i) => (
              <motion.div
                key={agent.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-start gap-4 bg-card border border-border rounded-xl p-5"
              >
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <agent.icon className={`w-5 h-5 ${agent.color}`} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-1">{agent.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{agent.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-muted-foreground">Start free. Scale as you grow.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`rounded-xl border p-6 flex flex-col ${
                  plan.highlighted
                    ? "border-primary bg-primary/5 glow-primary"
                    : "border-border bg-card"
                }`}
              >
                {plan.highlighted && (
                  <span className="text-[10px] font-semibold text-primary uppercase tracking-wider mb-3">
                    Most Popular
                  </span>
                )}
                <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mt-2 mb-5">
                  <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-sm text-muted-foreground">{plan.period}</span>
                </div>
                <ul className="space-y-2.5 flex-1 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <ChevronRight className="w-3 h-3 text-primary flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/login?signup=true"
                  className={`text-center text-sm font-medium py-2.5 rounded-lg transition-colors ${
                    plan.highlighted
                      ? "gradient-ai text-background hover:opacity-90"
                      : "border border-border text-foreground hover:bg-muted"
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded gradient-ai flex items-center justify-center">
              <Database className="w-3 h-3 text-background" />
            </div>
            <span className="text-sm font-semibold text-foreground">MongoAI</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} MongoAI. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Docs</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
