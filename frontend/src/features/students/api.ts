import { api } from "@/lib/axios";
import type { StudentProfileDTO, StudentScheduleDTO } from "./types";

export async function getStudentProfile(userId: string | number) {
  const { data } = await api.get<StudentProfileDTO>(`/student/profile/${userId}`);
  return data;
}

export async function updateStudentInfo(payload: Partial<StudentProfileDTO>) {
  const { data } = await api.post<StudentProfileDTO>(`/student/updateInfo`, payload);
  return data;
}

export async function getStudentSchedules(userId: string | number) {
  const { data } = await api.get<StudentScheduleDTO[]>(`/student/schedules/${userId}`);
  return data;
}


