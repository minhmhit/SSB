"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/hooks/use-auth";

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    const role = user.role;
    const redirect = role === "admin" ? "/admin" : role === "driver" ? "/driver" : "/student";
    router.replace(`${redirect}/dashboard`);
  }, [user, router]);

  return null;
}


