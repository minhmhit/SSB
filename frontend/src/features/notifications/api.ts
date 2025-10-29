import { api } from "@/lib/axios";
import type { NotificationDTO } from "./types";

export async function listMyNotifications(userId: string | number) {
  const { data } = await api.get<NotificationDTO[]>(`/notification/my/${userId}`);
  return data;
}

export async function markAsRead(payload: { notification_id: string | number; user_id?: string | number }) {
  const { data } = await api.post(`/notification/read`, payload);
  return data;
}

export async function markAllAsRead(userId: string | number) {
  const { data } = await api.put(`/notification/readAll/${userId}`);
  return data;
}

export async function deleteNotification(userId: string | number, notificationId: string | number) {
  const { data } = await api.delete(`/notification/delete/${userId}/${notificationId}`);
  return data;
}


