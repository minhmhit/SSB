"use client";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { getStudentSchedules } from "@/features/students/api";

export default function StudentSchedulesPage() {
  const { user } = useAuth();
  const { data = [], isLoading, error } = useQuery({
    queryKey: ["student-schedules", user?.id],
    queryFn: () => getStudentSchedules(user!.id),
    enabled: !!user?.id,
  });

  if (isLoading) return <div>Đang tải...</div>;
  if (error) return <div className="text-red-500">Lỗi tải lịch trình</div>;

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Lịch trình của tôi</h2>
      <ul className="list-disc pl-6">
        {data.map((it: any) => (
          <li key={it.id}>{it.date ?? it.id}</li>
        ))}
      </ul>
    </div>
  );
}


