"use client";
import { AuthForm } from "@/features/auth/components/auth-form";

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] grid place-items-center p-4">
      <AuthForm mode="login" />
    </div>
  );
}


