import React from "react";
import { RoleGuard } from "@/features/auth/utils/role-guard";

export default function DriverLayout({ children }: { children: React.ReactNode }) {
  return <RoleGuard role="driver">{children}</RoleGuard>;
}


