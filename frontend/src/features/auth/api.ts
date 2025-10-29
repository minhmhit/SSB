import { api } from "@/lib/axios";
import { AuthResponse } from "./types";

export async function loginApi(payload: { email: string; password: string }) {
  const { data } = await api.post<any>("/user/login", payload);
  // Backend trả về { message, data: { result: { userid, username, email, role }, accessToken } }
  const result = data?.data?.result ?? {};
  const accessToken = data?.data?.accessToken ?? data?.token ?? data?.access_token;
  const mapped: AuthResponse = {
    token: accessToken,
    user: {
      id: result.userid ?? result.id,
      name: result.username ?? result.name,
      email: result.email,
      role: result.role,
    },
  };
  return mapped;
}

export async function registerApi(payload: { name?: string; email: string; password: string; role?: string }) {
  const { data } = await api.post<AuthResponse>("/user/register", payload);
  return data;
}


