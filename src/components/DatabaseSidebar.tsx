import { useState } from "react";
import { Database, ChevronDown, ChevronRight, Table2, Search, Plus, Settings, Clock } from "lucide-react";
import { mockDatabases, type MongoCollection } from "@/lib/mock-data";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  selectedCollection: string;
  onSelectCollection: (db: string, collection: string) => void;
  onShowHistory: () => void;
}

export function DatabaseSidebar({ selectedCollection, onSelectCollection, onShowHistory }: Props) {
  const [expandedDbs, setExpandedDbs] = useState<string[]>(["ecommerce_prod"]);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleDb = (name: string) => {
    setExpandedDbs((prev) =>
      prev.includes(name) ? prev.filter((d) => d !== name) : [...prev, name]
    );
  };

  const filteredDatabases = mockDatabases.map((db) => ({
    ...db,
    collections: db.collections.filter((c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  }));

  return (
    <div className="w-64 h-full flex flex-col border-r border-border bg-sidebar">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg gradient-ai flex items-center justify-center">
            <Database className="w-4 h-4 text-background" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-foreground">MongoAI</h1>
            <p className="text-[10px] text-muted-foreground">Smart Explorer</p>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search collections..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-muted border border-border rounded-md pl-8 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
      </div>

      {/* Connection status */}
      <div className="px-4 py-2 border-b border-border">
        <div className="flex items-center gap-2 text-xs">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-muted-foreground">Connected</span>
          <span className="text-muted-foreground ml-auto">localhost:27017</span>
        </div>
      </div>

      {/* Database tree */}
      <div className="flex-1 overflow-y-auto py-2">
        {filteredDatabases.map((db) => (
          <div key={db.name}>
            <button
              onClick={() => toggleDb(db.name)}
              className="w-full flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
            >
              {expandedDbs.includes(db.name) ? (
                <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
              )}
              <Database className="w-3.5 h-3.5 text-primary" />
              <span>{db.name}</span>
              <span className="ml-auto text-muted-foreground text-[10px]">
                {db.collections.length}
              </span>
            </button>

            <AnimatePresence>
              {expandedDbs.includes(db.name) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="overflow-hidden"
                >
                  {db.collections.map((col) => (
                    <CollectionItem
                      key={col.name}
                      collection={col}
                      isSelected={selectedCollection === col.name}
                      onClick={() => onSelectCollection(db.name, col.name)}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Footer actions */}
      <div className="p-3 border-t border-border space-y-1">
        <button
          onClick={onShowHistory}
          className="w-full flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-sidebar-accent rounded-md transition-colors"
        >
          <Clock className="w-3.5 h-3.5" />
          Query History
        </button>
        <button className="w-full flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-sidebar-accent rounded-md transition-colors">
          <Plus className="w-3.5 h-3.5" />
          New Connection
        </button>
        <button className="w-full flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-sidebar-accent rounded-md transition-colors">
          <Settings className="w-3.5 h-3.5" />
          Settings
        </button>
      </div>
    </div>
  );
}

function CollectionItem({
  collection,
  isSelected,
  onClick,
}: {
  collection: MongoCollection;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2 pl-9 pr-3 py-1.5 text-xs transition-colors ${
        isSelected
          ? "bg-primary/10 text-primary border-r-2 border-primary"
          : "text-sidebar-foreground hover:bg-sidebar-accent"
      }`}
    >
      <Table2 className="w-3.5 h-3.5 flex-shrink-0" />
      <span className="truncate">{collection.name}</span>
      <span className="ml-auto text-[10px] text-muted-foreground tabular-nums">
        {collection.count.toLocaleString()}
      </span>
    </button>
  );
}
