import React from "react";
import { TopNav } from "@/components/common/top-nav";
import { SideNav } from "@/components/common/side-nav";
import { AuthProvider } from "@/features/auth/hooks/use-auth";
import { AuthGuard } from "@/features/auth/utils/auth-guard";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AuthGuard>
        <div className="flex min-h-screen flex-col">
          <TopNav />
          <div className="flex flex-1">
            <SideNav />
            <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
          </div>
        </div>
      </AuthGuard>
    </AuthProvider>
  );
}


