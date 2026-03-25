import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DatabaseSidebar } from "@/components/DatabaseSidebar";
import { DocumentTable } from "@/components/DocumentTable";
import { QueryEditor } from "@/components/QueryEditor";
import { AIChatPanel } from "@/components/AIChatPanel";
import { QueryHistory } from "@/components/QueryHistory";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import {
  Database, Link2, LogOut, BrainCircuit, BarChart3, Shield,
  Zap, Search, MessageSquare, GitBranch, Users
} from "lucide-react";

const features = [
  { icon: BrainCircuit, title: "AI-Powered Queries", desc: "Generate MongoDB queries from natural language using multi-agent AI." },
  { icon: BarChart3, title: "Smart Analytics", desc: "Auto-detect aggregations and visualize results with bar & pie charts." },
  { icon: Shield, title: "Security First", desc: "Blocks unsafe operators like $where and $function before execution." },
  { icon: Search, title: "Data Explorer", desc: "Browse collections, view documents in table or JSON, with pagination." },
  { icon: MessageSquare, title: "AI Chat Assistant", desc: "ChatGPT-style panel that explains queries and suggests optimizations." },
  { icon: GitBranch, title: "Query History", desc: "Save, browse, and re-run previous queries with one click." },
];

const Index = () => {
  const { isDbConnected, logout } = useAuth();
  const navigate = useNavigate();
  const [selectedDb, setSelectedDb] = useState("ecommerce_prod");
  const [selectedCollection, setSelectedCollection] = useState("users");
  const [showHistory, setShowHistory] = useState(false);

  const handleSelectCollection = (db: string, collection: string) => {
    setSelectedDb(db);
    setSelectedCollection(collection);
  };

  if (!isDbConnected) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        {/* Header */}
        <header className="border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-sm z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-ai flex items-center justify-center">
              <Database className="w-4 h-4 text-background" />
            </div>
            <span className="text-base font-bold text-foreground">MongoAI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
          </nav>
          <button
            onClick={() => { logout(); navigate("/login"); }}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </header>

        {/* Hero — No DB Connected */}
        <section className="flex-1 flex items-center justify-center px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-lg"
          >
            <div className="w-20 h-20 rounded-2xl bg-muted/60 border border-border flex items-center justify-center mx-auto mb-6">
              <Link2 className="w-10 h-10 text-muted-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-3">No database connected</h1>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Connect your MongoDB database to unlock AI-powered querying, smart analytics, and real-time data exploration.
            </p>
            <button
              onClick={() => navigate("/connect-database")}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg gradient-ai text-background font-semibold text-sm hover:opacity-90 transition-opacity glow-primary"
            >
              <Database className="w-4 h-4" />
              Connect Your Database
            </button>
          </motion.div>
        </section>

        {/* Features */}
        <section id="features" className="px-6 py-16 border-t border-border">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl font-bold text-foreground mb-2">Powerful Features</h2>
              <p className="text-sm text-muted-foreground">Everything you need to master your MongoDB data.</p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <f.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground mb-1">{f.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="px-6 py-16 border-t border-border">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h2 className="text-2xl font-bold text-foreground mb-4">About MongoAI</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                MongoAI is an AI-powered MongoDB management platform designed for developers who move fast.
                Instead of writing complex aggregation pipelines by hand, describe what you need in plain English
                and let our multi-agent AI system — Planner, Query Generator, Validator, and Insight Generator —
                handle the rest.
              </p>
              <div className="grid grid-cols-3 gap-6 mt-10">
                {[
                  { icon: Zap, label: "Lightning Fast", value: "< 200ms" },
                  { icon: Users, label: "Built for Teams", value: "Multi-user" },
                  { icon: Shield, label: "Enterprise Security", value: "SOC-2 Ready" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                    <p className="text-lg font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border px-6 py-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} MongoAI. Built for developers who move fast.
        </footer>
      </div>
    );
  }

  return (
    <div className="h-screen flex overflow-hidden bg-background">
      <div className="relative flex-shrink-0">
        <DatabaseSidebar
          selectedCollection={selectedCollection}
          onSelectCollection={handleSelectCollection}
          onShowHistory={() => setShowHistory(true)}
        />
        <AnimatePresence>
          {showHistory && <QueryHistory onClose={() => setShowHistory(false)} />}
        </AnimatePresence>
      </div>
      <div className="flex-1 flex flex-col min-w-0">
        <QueryEditor collection={selectedCollection} />
        <DocumentTable collection={selectedCollection} />
      </div>
      <AIChatPanel />
    </div>
  );
};

export default Index;
