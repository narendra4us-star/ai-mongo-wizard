import { useState } from "react";
import { Table2, Code2, ChevronLeft, ChevronRight, Copy, Check } from "lucide-react";
import { mockDocuments, type MongoDocument } from "@/lib/mock-data";
import { motion } from "framer-motion";

interface Props {
  collection: string;
}

export function DocumentTable({ collection }: Props) {
  const [viewMode, setViewMode] = useState<"table" | "json">("table");
  const [currentPage, setCurrentPage] = useState(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const perPage = 10;
  const documents = mockDocuments;
  const totalPages = Math.ceil(documents.length / perPage);

  const columns = documents.length > 0
    ? Object.keys(documents[0]).filter((k) => k !== "_id")
    : [];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-card">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-foreground">{collection}</h2>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
            {documents.length.toLocaleString()} docs
          </span>
        </div>
        <div className="flex items-center gap-1 bg-muted rounded-md p-0.5">
          <button
            onClick={() => setViewMode("table")}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs transition-colors ${
              viewMode === "table"
                ? "bg-surface-elevated text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Table2 className="w-3.5 h-3.5" />
            Table
          </button>
          <button
            onClick={() => setViewMode("json")}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs transition-colors ${
              viewMode === "json"
                ? "bg-surface-elevated text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            JSON
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {viewMode === "table" ? (
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/50 sticky top-0">
                <th className="text-left px-3 py-2 text-muted-foreground font-medium w-8">#</th>
                <th className="text-left px-3 py-2 text-muted-foreground font-medium font-mono">_id</th>
                {columns.map((col) => (
                  <th
                    key={col}
                    className="text-left px-3 py-2 text-muted-foreground font-medium"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {documents.map((doc, i) => (
                <motion.tr
                  key={doc._id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-border hover:bg-muted/30 transition-colors group"
                >
                  <td className="px-3 py-2 text-muted-foreground">{i + 1}</td>
                  <td className="px-3 py-2 font-mono text-primary/80 max-w-[140px] truncate">
                    <div className="flex items-center gap-1">
                      <span className="truncate">{doc._id}</span>
                      <button
                        onClick={() => handleCopy(doc._id, doc._id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                      >
                        {copiedId === doc._id ? (
                          <Check className="w-3 h-3 text-success" />
                        ) : (
                          <Copy className="w-3 h-3 text-muted-foreground hover:text-foreground" />
                        )}
                      </button>
                    </div>
                  </td>
                  {columns.map((col) => (
                    <td key={col} className="px-3 py-2 max-w-[160px] truncate">
                      <CellValue value={doc[col]} />
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-4 space-y-2">
            {documents.map((doc, i) => (
              <motion.div
                key={doc._id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-code-bg rounded-lg p-3 border border-border group relative"
              >
                <button
                  onClick={() => handleCopy(JSON.stringify(doc, null, 2), doc._id)}
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-muted"
                >
                  {copiedId === doc._id ? (
                    <Check className="w-3.5 h-3.5 text-success" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                  )}
                </button>
                <pre className="text-xs font-mono text-foreground overflow-x-auto">
                  {JSON.stringify(doc, null, 2)}
                </pre>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-border bg-card">
        <span className="text-xs text-muted-foreground">
          Showing {documents.length} of {documents.length} documents
        </span>
        <div className="flex items-center gap-1">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="p-1 rounded hover:bg-muted disabled:opacity-30 transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          </button>
          <span className="text-xs text-muted-foreground px-2">
            {currentPage} / {totalPages || 1}
          </span>
          <button
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="p-1 rounded hover:bg-muted disabled:opacity-30 transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}

function CellValue({ value }: { value: unknown }) {
  if (value === null || value === undefined) {
    return <span className="text-muted-foreground italic">null</span>;
  }
  if (typeof value === "boolean") {
    return (
      <span className={value ? "text-success" : "text-destructive"}>
        {value.toString()}
      </span>
    );
  }
  if (typeof value === "number") {
    return <span className="text-info tabular-nums">{value.toLocaleString()}</span>;
  }
  if (typeof value === "string" && value.match(/^\d{4}-\d{2}-\d{2}/)) {
    return <span className="text-warning">{new Date(value).toLocaleDateString()}</span>;
  }
  return <span className="text-foreground">{String(value)}</span>;
}
