import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";

interface SavedConnection {
  id: string;
  name: string;
  uri: string;
  lastUsed: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  isDbConnected: boolean;
  currentConnection: SavedConnection | null;
  savedConnections: SavedConnection[];
  login: (email: string, password: string) => void;
  logout: () => void;
  connectDb: (name: string, uri: string) => void;
  disconnectDb: () => void;
  removeSavedConnection: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    localStorage.getItem("mongoai_auth") === "true"
  );
  const [isDbConnected, setIsDbConnected] = useState(() =>
    localStorage.getItem("mongoai_db_connected") === "true"
  );
  const [currentConnection, setCurrentConnection] = useState<SavedConnection | null>(() => {
    const saved = localStorage.getItem("mongoai_current_conn");
    return saved ? JSON.parse(saved) : null;
  });
  const [savedConnections, setSavedConnections] = useState<SavedConnection[]>(() => {
    const saved = localStorage.getItem("mongoai_saved_conns");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("mongoai_saved_conns", JSON.stringify(savedConnections));
  }, [savedConnections]);

  const login = useCallback((_email: string, _password: string) => {
    setIsAuthenticated(true);
    localStorage.setItem("mongoai_auth", "true");
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setIsDbConnected(false);
    setCurrentConnection(null);
    localStorage.removeItem("mongoai_auth");
    localStorage.removeItem("mongoai_db_connected");
    localStorage.removeItem("mongoai_current_conn");
  }, []);

  const connectDb = useCallback((name: string, uri: string) => {
    const conn: SavedConnection = {
      id: crypto.randomUUID(),
      name,
      uri: maskUri(uri),
      lastUsed: new Date().toISOString(),
    };
    setCurrentConnection(conn);
    setIsDbConnected(true);
    localStorage.setItem("mongoai_db_connected", "true");
    localStorage.setItem("mongoai_current_conn", JSON.stringify(conn));
    setSavedConnections((prev) => {
      const exists = prev.find((c) => c.uri === conn.uri);
      if (exists) {
        return prev.map((c) => (c.uri === conn.uri ? { ...c, lastUsed: conn.lastUsed } : c));
      }
      return [...prev, conn];
    });
  }, []);

  const disconnectDb = useCallback(() => {
    setIsDbConnected(false);
    setCurrentConnection(null);
    localStorage.removeItem("mongoai_db_connected");
    localStorage.removeItem("mongoai_current_conn");
  }, []);

  const removeSavedConnection = useCallback((id: string) => {
    setSavedConnections((prev) => prev.filter((c) => c.id !== id));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isDbConnected,
        currentConnection,
        savedConnections,
        login,
        logout,
        connectDb,
        disconnectDb,
        removeSavedConnection,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

function maskUri(uri: string): string {
  try {
    const url = new URL(uri);
    if (url.password) url.password = "****";
    return url.toString();
  } catch {
    return uri.replace(/:([^@]+)@/, ":****@");
  }
}
