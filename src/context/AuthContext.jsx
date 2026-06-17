import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { clearUser, loadUser, saveUser } from "../services/storageService.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser);

  const login = useCallback((values) => {
    const nextUser = {
      id: crypto.randomUUID(),
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      signedInAt: new Date().toISOString()
    };

    saveUser(nextUser);
    setUser(nextUser);
    return nextUser;
  }, []);

  const logout = useCallback(() => {
    clearUser();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout
    }),
    [user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
