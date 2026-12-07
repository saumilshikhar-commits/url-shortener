
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import api from "../../services/api";
import {
  loginUser as loginRequest,
  type User,
} from "../../services/authService";
import { tokenStorage } from "../../services/tokenStorage";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Restore the user when the app is reopened in the same tab session.
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const accessToken = tokenStorage.getAccessToken();
        const refreshToken = tokenStorage.getRefreshToken();

        if (!accessToken && !refreshToken) {
          return;
        }

        // If access token is missing, try refreshing first.
        if (!accessToken && refreshToken) {
          const response = await api.post("/auth/refresh", {
            refreshToken,
          });

          tokenStorage.setTokens(
            response.data.data.accessToken,
            response.data.data.refreshToken
          );
        }

        const response = await api.get("/auth/me");
        setUser(response.data.data.user);
      } catch (error) {
        tokenStorage.clearTokens();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = async (email: string, password: string) => {
    const data = await loginRequest({ email, password });

    tokenStorage.setTokens(data.accessToken, data.refreshToken);
    setUser(data.user);
  };

  const logout = async () => {
    const refreshToken = tokenStorage.getRefreshToken();

    try {
      if (refreshToken) {
        await api.post("/auth/logout", { refreshToken });
      }
    } finally {
      tokenStorage.clearTokens();
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
