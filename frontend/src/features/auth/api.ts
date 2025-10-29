import { api } from "@/lib/axios";
import { AuthResponse } from "./types";

export async function loginApi(payload: { email: string; password: string }) {
  const { data } = await api.post<AuthResponse>("/user/login", payload);
  return data;
}

export async function registerApi(payload: { name?: string; email: string; password: string; role?: string }) {
  const { data } = await api.post<AuthResponse>("/user/register", payload);
  return data;
}


