"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { getDriverStudents, markAttendance } from "@/features/drivers/api";
import { Button } from "@/components/ui/button";

export default function DriverStudentsPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const { data = [], isLoading, error } = useQuery({
    queryKey: ["driver-students", user?.id],
    queryFn: () => getDriverStudents(user!.id),
    enabled: !!user?.id,
  });

  const attMut = useMutation({
    mutationFn: (vars: { student_id: any; status: string }) => markAttendance(vars),
    onMutate: async (vars) => {
      await qc.cancelQueries({ queryKey: ["driver-students", user?.id] });
      const prev = qc.getQueryData<any>(["driver-students", user?.id]);
      qc.setQueryData<any>(["driver-students", user?.id], (old: any[] = []) =>
        old.map((s: any) => (s.id === vars.student_id ? { ...s, status: vars.status } : s))
      );
      return { prev };
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.prev) qc.setQueryData(["driver-students", user?.id], ctx.prev);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ["driver-students", user?.id] }),
  });

  if (isLoading) return <div>Đang tải...</div>;
  if (error) return <div className="text-red-500">Lỗi tải danh sách học sinh</div>;

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Học sinh</h2>
      <ul className="space-y-2">
        {data.map((st: any) => (
          <li key={st.id} className="flex items-center justify-between border rounded p-2">
            <div>{st.name} <span className="text-muted-foreground">({st.status ?? "-"})</span></div>
            <div className="flex gap-2">
              <Button size="sm" onClick={() => attMut.mutate({ student_id: st.id, status: "present" })}>Có mặt</Button>
              <Button size="sm" variant="outline" onClick={() => attMut.mutate({ student_id: st.id, status: "absent" })}>Vắng</Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}


