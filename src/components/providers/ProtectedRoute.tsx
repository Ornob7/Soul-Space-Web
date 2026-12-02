"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Loader from "../Loader";
import { useAuth } from "./authContext";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { auth } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (auth.initialized && !auth.isAuthenticated) {
      router.replace(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
    }
  }, [auth, router, pathname]);

  if (!auth.initialized) return <Loader />;

  if (!auth.isAuthenticated) return null;

  return <>{children}</>;
};

export default ProtectedRoute;
