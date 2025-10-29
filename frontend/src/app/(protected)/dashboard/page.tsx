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
    const redirect = role === "admin"
      ? "/admin/users"
      : role === "driver"
      ? "/driver/schedules"
      : "/student/schedules";
    router.replace(redirect);
  }, [user, router]);

  return null;
}


