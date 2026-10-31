import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { AuthContext } from "./useAuth";

const Base_URL = import.meta.env.VITE_API_BASE_URL;

async function fetchAuthState() {
  try {
    const res = await axios.get(`${Base_URL}/loginstatus`, { withCredentials: true });
    const loggedIn = Boolean(res?.data?.isLogin);

    if (!loggedIn) {
      return { loggedIn: false, user: { username: "", email: "" } };
    }

    const userRes = await axios.get(`${Base_URL}/userdata`, { withCredentials: true });
    return {
      loggedIn: true,
      user: {
        username: userRes.data.username || "",
        email: userRes.data.email || "",
      },
    };
  } catch (err) {
    if ((err.response?.status ?? err.status) === 401) {
      try {
        const refreshRes = await axios.get(`${Base_URL}/refreshTokens`, { withCredentials: true });
        if (refreshRes?.data?.isLogin) {
          const userRes = await axios.get(`${Base_URL}/userdata`, { withCredentials: true });
          return {
            loggedIn: true,
            user: {
              username: userRes.data.username || "",
              email: userRes.data.email || "",
            },
          };
        }
      } catch (refreshErr) {
        console.error("Error occurred while refreshing tokens:", refreshErr);
      }
    }
    return { loggedIn: false, user: { username: "", email: "" } };
  }
}

export function AuthProvider({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState({ username: "", email: "" });

  const checkAuth = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await fetchAuthState();
      setIsAuthenticated(result.loggedIn);
      setUser(result.user);
      return result.loggedIn;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    fetchAuthState()
      .then((result) => {
        if (!isMounted) return;
        setIsAuthenticated(result.loggedIn);
        setUser(result.user);
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const logout = useCallback(async () => {
    try {
      await axios.post(`${Base_URL}/logout`, {}, { withCredentials: true });
      setIsAuthenticated(false);
      setUser({ username: "", email: "" });
      toast("Logged out successfully!", { className: "font-bold text-lg" });
    } catch (error) {
      console.error("Logout failed:", error);
      toast("Logout failed", { className: "font-bold text-lg" });
    }
  }, []);

  return (
    <AuthContext.Provider value={{ isLoading, isAuthenticated, user, checkAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
