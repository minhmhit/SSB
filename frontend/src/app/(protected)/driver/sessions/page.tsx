
"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { getDriverSessions, startSession, endSession } from "@/features/drivers/api";
import { Button } from "@/components/ui/button";

export default function DriverSessionsPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const { data = [], isLoading, error } = useQuery({
    queryKey: ["driver-sessions", user?.id],
    queryFn: () => getDriverSessions(user!.id),
    enabled: !!user?.id,
  });

  const startMut = useMutation({
    mutationFn: () => startSession({}),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["driver-sessions"] }),
  });
  const endMut = useMutation({
    mutationFn: (id: any) => endSession(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["driver-sessions"] }),
  });

  if (isLoading) return <div>Đang tải...</div>;
  if (error) return <div className="text-red-500">Lỗi tải phiên</div>;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Phiên làm việc</h2>
        <Button onClick={() => startMut.mutate()} disabled={startMut.isPending}>Bắt đầu phiên</Button>
      </div>
      <ul className="space-y-2">
        {data.map((s: any) => (
          <li key={s.id} className="flex items-center justify-between border rounded p-2">
            <div>#{s.id} {s.active ? "(đang hoạt động)" : ""}</div>
            {!s.endedAt && (
              <Button variant="destructive" size="sm" onClick={() => endMut.mutate(s.id)} disabled={endMut.isPending}>Kết thúc</Button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
