import React from "react";
import { RoleGuard } from "@/features/auth/utils/role-guard";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return <RoleGuard role="student">{children}</RoleGuard>;
}


