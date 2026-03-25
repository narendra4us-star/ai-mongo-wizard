import { useState } from "react";
import { Play, Sparkles, RotateCcw, Copy, Check } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  collection: string;
}

export function QueryEditor({ collection }: Props) {
  const [query, setQuery] = useState(`db.${collection}.find({\n  \n})`);
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleRun = () => {
    setIsRunning(true);
    setTimeout(() => setIsRunning(false), 800);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(query);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="border-b border-border bg-card">
      <div className="flex items-center justify-between px-4 py-1.5 bg-muted/30 border-b border-border">
        <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
          Query Editor
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={handleCopy}
            className="p-1 rounded hover:bg-muted transition-colors"
            title="Copy query"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-success" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-muted-foreground" />
            )}
          </button>
          <button
            onClick={() => setQuery(`db.${collection}.find({\n  \n})`)}
            className="p-1 rounded hover:bg-muted transition-colors"
            title="Reset"
          >
            <RotateCcw className="w-3.5 h-3.5 text-muted-foreground" />
          </button>
          <button
            onClick={handleRun}
            disabled={isRunning}
            className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors ml-1"
          >
            {isRunning ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-3.5 h-3.5" />
              </motion.div>
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            {isRunning ? "Running..." : "Execute"}
          </button>
        </div>
      </div>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-10 bg-muted/20 border-r border-border flex flex-col items-center pt-2 text-[10px] text-muted-foreground font-mono">
          {query.split("\n").map((_, i) => (
            <div key={i} className="leading-5">{i + 1}</div>
          ))}
        </div>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-code-bg text-foreground font-mono text-xs p-2 pl-12 resize-none focus:outline-none focus:ring-1 focus:ring-ring/50 leading-5 min-h-[80px]"
          rows={Math.max(3, query.split("\n").length)}
          spellCheck={false}
        />
      </div>
    </div>
  );
}
