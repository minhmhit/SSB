"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../hooks/use-auth";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, token } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!token) {
      router.replace("/login");
    }
  }, [token, router]);

  if (!token) return null;
  return <>{children}</>;
}


