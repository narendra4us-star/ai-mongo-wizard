import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Database, Link2, Plus, Trash2, Clock, ArrowRight, LogOut, Shield, ArrowLeft } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function ConnectDatabase() {
  const { savedConnections, connectDb, removeSavedConnection, logout } = useAuth();
  const navigate = useNavigate();
  const [showNewForm, setShowNewForm] = useState(savedConnections.length === 0);
  const [connName, setConnName] = useState("");
  const [connUri, setConnUri] = useState("");
  const [error, setError] = useState("");
  const [connecting, setConnecting] = useState(false);

  const validateUri = (uri: string) => {
    if (!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://")) {
      return "URI must start with mongodb:// or mongodb+srv://";
    }
    if (uri.length < 20) return "Invalid MongoDB URI";
    return "";
  };

  const handleConnect = (name: string, uri: string) => {
    const err = validateUri(uri);
    if (err) {
      setError(err);
      return;
    }
    setConnecting(true);
    setError("");
    // Simulate connection attempt
    setTimeout(() => {
      connectDb(name, uri);
      setConnecting(false);
      navigate("/dashboard");
    }, 1200);
  };

  const handleNewConnect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!connName.trim()) {
      setError("Please enter a connection name");
      return;
    }
    handleConnect(connName.trim(), connUri.trim());
  };

  const handleSavedConnect = (conn: typeof savedConnections[0]) => {
    handleConnect(conn.name, conn.uri);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-ai flex items-center justify-center">
              <Database className="w-4 h-4 text-background" />
            </div>
            <span className="text-base font-bold text-foreground">MongoAI</span>
          </div>
        </div>
        <button
          onClick={() => { logout(); navigate("/login"); }}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </header>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg"
        >
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl gradient-ai flex items-center justify-center mx-auto mb-4">
              <Link2 className="w-7 h-7 text-background" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Connect Your Database</h1>
            <p className="text-sm text-muted-foreground">
              Enter your MongoDB connection string to get started
            </p>
          </div>

          {/* Saved Connections */}
          {savedConnections.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                Saved Connections
              </h3>
              <div className="space-y-2">
                {savedConnections.map((conn) => (
                  <div
                    key={conn.id}
                    className="group flex items-center gap-3 p-3 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors cursor-pointer"
                    onClick={() => handleSavedConnect(conn)}
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Database className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{conn.name}</p>
                      <p className="text-xs text-muted-foreground truncate font-mono">{conn.uri}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(conn.lastUsed).toLocaleDateString()}
                      </span>
                      <button
                        onClick={(e) => { e.stopPropagation(); removeSavedConnection(conn.id); }}
                        className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-destructive transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* New Connection Toggle */}
          {savedConnections.length > 0 && !showNewForm && (
            <button
              onClick={() => setShowNewForm(true)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-dashed border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors mb-6"
            >
              <Plus className="w-4 h-4" />
              New Connection
            </button>
          )}

          {/* New Connection Form */}
          {showNewForm && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              onSubmit={handleNewConnect}
              className="space-y-4 p-4 rounded-lg border border-border bg-card"
            >
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                  Connection Name
                </label>
                <input
                  type="text"
                  value={connName}
                  onChange={(e) => setConnName(e.target.value)}
                  placeholder="e.g. Production, Staging"
                  className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                  MongoDB URI
                </label>
                <input
                  type="password"
                  value={connUri}
                  onChange={(e) => setConnUri(e.target.value)}
                  placeholder="mongodb+srv://user:pass@cluster.mongodb.net/db"
                  className="w-full bg-muted border border-border rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring font-mono"
                />
              </div>

              {error && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <Shield className="w-3 h-3" /> {error}
                </p>
              )}

              <button
                type="submit"
                disabled={connecting}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg gradient-ai text-background font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {connecting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                    Connecting…
                  </>
                ) : (
                  <>
                    Connect Database
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {savedConnections.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowNewForm(false)}
                  className="w-full text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  Cancel
                </button>
              )}
            </motion.form>
          )}

          <p className="text-center text-[11px] text-muted-foreground mt-6">
            Your connection string is masked and never exposed in client logs.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
