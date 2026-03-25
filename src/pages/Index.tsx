import { useState } from "react";
import { DatabaseSidebar } from "@/components/DatabaseSidebar";
import { DocumentTable } from "@/components/DocumentTable";
import { QueryEditor } from "@/components/QueryEditor";
import { AIChatPanel } from "@/components/AIChatPanel";
import { QueryHistory } from "@/components/QueryHistory";
import { AnimatePresence } from "framer-motion";

const Index = () => {
  const [selectedDb, setSelectedDb] = useState("ecommerce_prod");
  const [selectedCollection, setSelectedCollection] = useState("users");
  const [showHistory, setShowHistory] = useState(false);

  const handleSelectCollection = (db: string, collection: string) => {
    setSelectedDb(db);
    setSelectedCollection(collection);
  };

  return (
    <div className="h-screen flex overflow-hidden bg-background">
      {/* Left sidebar */}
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

      {/* Center panel */}
      <div className="flex-1 flex flex-col min-w-0">
        <QueryEditor collection={selectedCollection} />
        <DocumentTable collection={selectedCollection} />
      </div>

      {/* Right AI chat panel */}
      <AIChatPanel />
    </div>
  );
};

export default Index;
