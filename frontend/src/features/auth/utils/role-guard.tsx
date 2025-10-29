"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../hooks/use-auth";

export function RoleGuard({ role, children }: { role: "admin" | "driver" | "student"; children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!user) return;
    if (user.role !== role) {
      const redirect = user.role === "admin" ? "/admin" : user.role === "driver" ? "/driver" : "/student";
      router.replace(`${redirect}/dashboard`);
    }
  }, [user, role, router]);

  if (!user || user.role !== role) return null;
  return <>{children}</>;
}


