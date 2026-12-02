"use client";

import {
  createContext,
  useState,
  useEffect,
  ReactNode,
  useContext,
} from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { apiRoutes } from "@/lib/route";
import { IAPIResponse, IUser } from "@/types";
import toast from "react-hot-toast";
import { useFetch } from "@/lib/reactQuery";

// ----------------------
// Types
// ----------------------

interface AuthState {
  user: IUser | null;
  isAuthenticated: boolean;
  initialized: boolean;
}

interface AuthContextProps {
  auth: AuthState;
  setAuth: (user: IUser | null) => void;
  loading: boolean;
  logout: () => void;
}

// ----------------------
// Defaults
// ----------------------
const defaultAuth: AuthState = {
  user: null,
  isAuthenticated: false,
  initialized: false,
};

// ----------------------
// Context
// ----------------------
export const AuthContext = createContext<AuthContextProps>({
  auth: defaultAuth,
  setAuth: () => {},
  loading: true,
  logout: () => {},
});

// ----------------------
// Provider
// ----------------------
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [auth, setAuthState] = useState<AuthState>(defaultAuth);
  const router = useRouter();

  // ----------------------
  // Set auth state
  // ----------------------
  const setAuth = (user: IUser | null) => {
    setAuthState({
      user,
      isAuthenticated: !!user,
      initialized: true,
    });
  };

  const { data, isLoading } = useFetch<IAPIResponse<IUser>>(
    apiRoutes.auth.myProfile
  );

  useEffect(() => {
    if (!isLoading) {
      setAuth(data?.data || null);
    }
  }, [data, isLoading]);

  // ----------------------
  // Logout
  // ----------------------
  const logout = async () => {
    try {
      const response = await api.post(apiRoutes.auth.logout, {});
      const data = response.data as IAPIResponse<null>;
      if (data.success) {
        setAuth(null);
        router.replace("/login");
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (err: any) {
      toast.error(err?.data?.message || "Something went wrong");
      console.error("Logout failed:", err);
    }
  };

  return (
    <AuthContext.Provider value={{ auth, setAuth, loading: isLoading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// ----------------------
// Hook
// ----------------------
export const useAuth = () => useContext(AuthContext);
