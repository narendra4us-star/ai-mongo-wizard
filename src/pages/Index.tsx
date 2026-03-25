import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DatabaseSidebar } from "@/components/DatabaseSidebar";
import { DocumentTable } from "@/components/DocumentTable";
import { QueryEditor } from "@/components/QueryEditor";
import { AIChatPanel } from "@/components/AIChatPanel";
import { QueryHistory } from "@/components/QueryHistory";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { Database, Link2, LogOut } from "lucide-react";

const Index = () => {
  const { isDbConnected, logout, disconnectDb } = useAuth();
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
      <div className="h-screen flex flex-col bg-background">
        <header className="border-b border-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-ai flex items-center justify-center">
              <Database className="w-4 h-4 text-background" />
            </div>
            <span className="text-base font-bold text-foreground">MongoAI</span>
          </div>
          <button
            onClick={() => { logout(); navigate("/login"); }}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </header>
        <div className="flex-1 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md"
          >
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-6">
              <Link2 className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">No database connected</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Connect your MongoDB database to start exploring collections, running queries, and using AI-powered insights.
            </p>
            <button
              onClick={() => navigate("/connect-database")}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg gradient-ai text-background font-semibold text-sm hover:opacity-90 transition-opacity glow-primary"
            >
              <Database className="w-4 h-4" />
              Connect Your Database
            </button>
          </motion.div>
        </div>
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
