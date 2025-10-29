import { api } from "@/lib/axios";
import { Paginated, UserDTO } from "./types";

export async function listUsers(_params: { page?: number; pageSize?: number; q?: string } = {}) {
  // Postman: GET /admin/getAllUsers (không phân trang). Map về Paginated theo độ dài mảng.
  const { data } = await api.get<any>("/admin/getAllUsers");
  const items: UserDTO[] = Array.isArray(data) ? data : data?.items ?? [];
  return { items, total: items.length } as Paginated<UserDTO>;
}

// Không có endpoint get user by id trong Postman, bỏ qua nếu không dùng
export async function getUser(id: string | number) {
  const list = await listUsers();
  return list.items.find((u) => String(u.id) === String(id)) as any;
}

export async function createUser(payload: Partial<UserDTO> & { password?: string }) {
  const { data } = await api.post<any>("/user/register", payload, { headers: { "Content-Type": "application/json" } });
  return data;
}

export async function updateUser(id: string | number, payload: Partial<UserDTO>) {
  const { data } = await api.put<any>(`/user/edit/${id}`, payload, { headers: { "Content-Type": "application/json" } });
  return data;
}

export async function deleteUser(id: string | number) {
  const { data } = await api.delete<any>(`/user/delete/${id}`);
  return data;
}


