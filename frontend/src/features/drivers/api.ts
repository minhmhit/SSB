import { api } from "@/lib/axios";
import type { DriverProfileDTO, DriverScheduleDTO, DriverSessionDTO, DriverStudentDTO } from "./types";

export async function getDriverProfile(userId: string | number) {
  const { data } = await api.get<DriverProfileDTO>(`/driver/profile/${userId}`);
  return data;
}

export async function updateDriverInfo(payload: Partial<DriverProfileDTO>) {
  const { data } = await api.put<DriverProfileDTO>(`/driver/editinfo`, payload);
  return data;
}

export async function getDriverSchedules(userId: string | number) {
  const { data } = await api.get<DriverScheduleDTO[]>(`/driver/schedules/${userId}`);
  return data;
}

export async function getDriverSessions(userId: string | number) {
  const { data } = await api.get<DriverSessionDTO[]>(`/driver/sessions/${userId}`);
  return data;
}

export async function startSession(payload: any) {
  const { data } = await api.put<DriverSessionDTO>(`/driver/session/start`, payload);
  return data;
}

export async function endSession(sessionId: string | number) {
  const { data } = await api.put<DriverSessionDTO>(`/driver/session/${sessionId}/end`);
  return data;
}

export async function getDriverStudents(userId: string | number) {
  const { data } = await api.get<DriverStudentDTO[]>(`/driver/students/${userId}`);
  return data;
}

export async function markAttendance(payload: { student_id: string | number; status: string; session_id?: string | number }) {
  const { data } = await api.post(`/driver/attendance`, payload);
  return data;
}

export async function updateLocation(payload: { lat: number; lng: number }) {
  // Theo Postman: POST /tracking/update
  const { data } = await api.post(`/tracking/update`, payload);
  return data;
}


