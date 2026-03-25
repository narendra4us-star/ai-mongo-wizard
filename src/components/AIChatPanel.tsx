import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Bot, User, Copy, Check, BarChart3, ChevronRight } from "lucide-react";
import { mockChatMessages, type ChatMessage } from "@/lib/mock-data";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const CHART_COLORS = [
  "hsl(173, 80%, 45%)",
  "hsl(260, 60%, 58%)",
  "hsl(38, 92%, 50%)",
  "hsl(142, 60%, 45%)",
  "hsl(210, 100%, 52%)",
];

export function AIChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: input,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: "Here are the results of your query:",
        query: `db.users.find({ active: true }).limit(10)`,
        explanation: "This query finds all active users and limits the results to 10 documents.",
        suggestions: ["Show inactive users", "Count by plan type", "Find top spenders"],
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="w-80 h-full flex flex-col border-l border-border bg-card">
      {/* Header */}
      <div className="p-3 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg gradient-ai flex items-center justify-center">
            <Bot className="w-4 h-4 text-background" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">AI Assistant</h3>
            <p className="text-[10px] text-muted-foreground">Query builder & insights</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-xs text-muted-foreground"
            >
              <Bot className="w-4 h-4 text-ai-purple" />
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-ai-purple animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-ai-purple animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-ai-purple animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input */}
      <div className="p-3 border-t border-border">
        <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about your data..."
            className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground px-2 py-1.5 focus:outline-none"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="p-1.5 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-30 transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex items-center gap-1 mt-2">
          <Sparkles className="w-3 h-3 text-ai-purple" />
          <span className="text-[10px] text-muted-foreground">
            Powered by AI — generates queries, charts & insights
          </span>
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const [copiedQuery, setCopiedQuery] = useState(false);

  const copyQuery = () => {
    if (message.query) {
      navigator.clipboard.writeText(message.query);
      setCopiedQuery(true);
      setTimeout(() => setCopiedQuery(false), 1500);
    }
  };

  if (message.role === "user") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-end"
      >
        <div className="max-w-[90%] bg-primary/15 border border-primary/20 rounded-xl rounded-tr-sm px-3 py-2">
          <p className="text-xs text-foreground">{message.content}</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-2"
    >
      <div className="flex items-start gap-2">
        <div className="w-5 h-5 rounded-md gradient-ai flex items-center justify-center flex-shrink-0 mt-0.5">
          <Bot className="w-3 h-3 text-background" />
        </div>
        <p className="text-xs text-foreground leading-relaxed">{message.content}</p>
      </div>

      {message.query && (
        <div className="ml-7 bg-code-bg rounded-lg border border-border overflow-hidden">
          <div className="flex items-center justify-between px-2 py-1 bg-muted/30 border-b border-border">
            <span className="text-[10px] text-muted-foreground font-mono">MongoDB Query</span>
            <button onClick={copyQuery} className="p-0.5 rounded hover:bg-muted transition-colors">
              {copiedQuery ? (
                <Check className="w-3 h-3 text-success" />
              ) : (
                <Copy className="w-3 h-3 text-muted-foreground" />
              )}
            </button>
          </div>
          <pre className="p-2 text-[11px] font-mono text-primary overflow-x-auto">
            {message.query}
          </pre>
        </div>
      )}

      {message.explanation && (
        <div className="ml-7 text-[11px] text-muted-foreground leading-relaxed">
          {message.explanation}
        </div>
      )}

      {message.chartData && (
        <div className="ml-7 bg-surface-elevated rounded-lg border border-border p-3">
          <div className="flex items-center gap-1.5 mb-2">
            <BarChart3 className="w-3.5 h-3.5 text-primary" />
            <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
              Visualization
            </span>
          </div>
          <div className="h-32">
            {message.chartType === "pie" ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={message.chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={25}
                    outerRadius={50}
                    dataKey="value"
                    stroke="none"
                  >
                    {message.chartData.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(220, 18%, 12%)",
                      border: "1px solid hsl(220, 14%, 18%)",
                      borderRadius: "8px",
                      fontSize: "11px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={message.chartData}>
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 10, fill: "hsl(215, 12%, 52%)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: "hsl(215, 12%, 52%)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(220, 18%, 12%)",
                      border: "1px solid hsl(220, 14%, 18%)",
                      borderRadius: "8px",
                      fontSize: "11px",
                    }}
                  />
                  <Bar dataKey="value" fill="hsl(173, 80%, 45%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      )}

      {message.suggestions && (
        <div className="ml-7 flex flex-wrap gap-1">
          {message.suggestions.map((s) => (
            <button
              key={s}
              className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-primary/5 transition-colors"
            >
              <ChevronRight className="w-2.5 h-2.5" />
              {s}
            </button>
          ))}
        </div>
      )}
    </motion.div>
  );
}
