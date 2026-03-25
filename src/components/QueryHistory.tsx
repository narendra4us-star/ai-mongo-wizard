import { Play, Clock, X } from "lucide-react";
import { mockQueryHistory } from "@/lib/mock-data";
import { motion } from "framer-motion";

interface Props {
  onClose: () => void;
}

export function QueryHistory({ onClose }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="absolute inset-0 z-20 bg-card border-r border-border flex flex-col"
    >
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Query History</h3>
        </div>
        <button onClick={onClose} className="p-1 rounded hover:bg-muted transition-colors">
          <X className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {mockQueryHistory.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-muted/30 border border-border rounded-lg p-3 group hover:border-primary/30 transition-colors"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary font-medium">
                {item.collection}
              </span>
              <span className="text-[10px] text-muted-foreground">{item.timestamp}</span>
            </div>
            <pre className="text-[11px] font-mono text-foreground mb-2 whitespace-pre-wrap">
              {item.query}
            </pre>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                <span>{item.resultCount.toLocaleString()} results</span>
                <span>{item.duration}</span>
              </div>
              <button className="opacity-0 group-hover:opacity-100 flex items-center gap-1 text-[10px] text-primary hover:text-primary/80 transition-all">
                <Play className="w-3 h-3" />
                Re-run
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
