"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { loginApi, registerApi } from "../api";
import { useRouter } from "next/navigation";
import { useAuth } from "../hooks/use-auth";

const loginSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Tối thiểu 6 ký tự"),
});

const registerSchema = loginSchema.extend({
  name: z.string().min(2, "Nhập tên"),
  role: z.enum(["admin", "driver", "student"]).optional(),
});

type LoginValues = z.infer<typeof loginSchema>;
type RegisterValues = z.infer<typeof registerSchema>;

export function AuthForm({ mode = "login" as "login" | "register" }) {
  const isLogin = mode === "login";
  const router = useRouter();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<LoginValues | RegisterValues>({
    resolver: zodResolver(isLogin ? loginSchema : registerSchema),
    defaultValues: isLogin ? { email: "", password: "" } : { name: "", email: "", password: "", role: "student" },
  });

  async function onSubmit(values: any) {
    setError(null);
    setLoading(true);
    try {
      const resp = isLogin ? await loginApi(values) : await registerApi(values);
      login(resp.user, resp.token);
      // Redirect theo role
      const role = resp.user.role;
      // Trang đích mặc định khả dụng theo mỗi role
      const redirect = role === "admin"
        ? "/admin/users"
        : role === "driver"
        ? "/driver/schedules"
        : "/student/schedules";
      router.replace(redirect);
    } catch (e: any) {
      setError(e?.response?.data?.message || "Có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>{isLogin ? "Đăng nhập" : "Đăng ký"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-3" onSubmit={form.handleSubmit(onSubmit)}>
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-sm" htmlFor="name">Họ tên</label>
              <Input id="name" {...form.register("name" as any)} />
              {(form.formState.errors as any)?.name && (
                <p className="text-xs text-red-500">{String((form.formState.errors as any).name?.message)}</p>
              )}
            </div>
          )}
          <div className="space-y-1">
            <label className="text-sm" htmlFor="email">Email</label>
            <Input id="email" type="email" {...form.register("email" as any)} />
            {form.formState.errors.email && (
              <p className="text-xs text-red-500">{String(form.formState.errors.email.message)}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-sm" htmlFor="password">Mật khẩu</label>
            <Input id="password" type="password" {...form.register("password" as any)} />
            {form.formState.errors.password && (
              <p className="text-xs text-red-500">{String(form.formState.errors.password.message)}</p>
            )}
          </div>
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-sm" htmlFor="role">Vai trò</label>
              <Input id="role" placeholder="student | driver | admin" {...form.register("role" as any)} />
              {(form.formState.errors as any)?.role && (
                <p className="text-xs text-red-500">{String((form.formState.errors as any).role?.message)}</p>
              )}
            </div>
          )}
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button disabled={loading} className="w-full" type="submit">
            {loading ? "Đang xử lý..." : isLogin ? "Đăng nhập" : "Đăng ký"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}


