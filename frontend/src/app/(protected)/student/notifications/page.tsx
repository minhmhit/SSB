"use client";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteNotification, listMyNotifications, markAllAsRead, markAsRead } from "@/features/notifications/api";
import { Button } from "@/components/ui/button";

export default function StudentNotificationsPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const { data = [], isLoading, error } = useQuery({
    queryKey: ["notifications", user?.id],
    queryFn: () => listMyNotifications(user!.id),
    enabled: !!user?.id,
  });

  const markMut = useMutation({
    mutationFn: (id: any) => markAsRead({ notification_id: id, user_id: user!.id }),
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: ["notifications", user?.id] });
      const prev = qc.getQueryData<any>(["notifications", user?.id]);
      qc.setQueryData<any>(["notifications", user?.id], (old: any[] = []) => old.map(n => n.id === id ? { ...n, read: true } : n));
      return { prev };
    },
    onError: (_e, _v, ctx) => ctx?.prev && qc.setQueryData(["notifications", user?.id], ctx.prev),
    onSettled: () => qc.invalidateQueries({ queryKey: ["notifications", user?.id] }),
  });

  const delMut = useMutation({
    mutationFn: (id: any) => deleteNotification(user!.id, id),
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: ["notifications", user?.id] });
      const prev = qc.getQueryData<any>(["notifications", user?.id]);
      qc.setQueryData<any>(["notifications", user?.id], (old: any[] = []) => old.filter(n => n.id !== id));
      return { prev };
    },
    onError: (_e, _v, ctx) => ctx?.prev && qc.setQueryData(["notifications", user?.id], ctx.prev),
    onSettled: () => qc.invalidateQueries({ queryKey: ["notifications", user?.id] }),
  });

  const markAllMut = useMutation({
    mutationFn: () => markAllAsRead(user!.id),
    onMutate: async () => {
      await qc.cancelQueries({ queryKey: ["notifications", user?.id] });
      const prev = qc.getQueryData<any>(["notifications", user?.id]);
      qc.setQueryData<any>(["notifications", user?.id], (old: any[] = []) => old.map(n => ({ ...n, read: true })));
      return { prev };
    },
    onError: (_e, _v, ctx) => ctx?.prev && qc.setQueryData(["notifications", user?.id], ctx.prev),
    onSettled: () => qc.invalidateQueries({ queryKey: ["notifications", user?.id] }),
  });

  const unread = data.filter((n: any) => !n.read).length;

  if (isLoading) return <div>Đang tải...</div>;
  if (error) return <div className="text-red-500">Lỗi tải thông báo</div>;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Thông báo</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Chưa đọc: {unread}</span>
          <Button size="sm" variant="outline" onClick={() => markAllMut.mutate()} disabled={markAllMut.isPending}>Đánh dấu đã đọc tất cả</Button>
        </div>
      </div>
      <ul className="space-y-2">
        {data.map((n: any) => (
          <li key={n.id} className="flex items-center justify-between border rounded p-2">
            <div>
              <div className="font-medium">{n.title ?? `#${n.id}`}</div>
              <div className="text-sm text-muted-foreground">{n.message}</div>
            </div>
            <div className="flex gap-2">
              {!n.read && <Button size="sm" onClick={() => markMut.mutate(n.id)}>Đánh dấu đã đọc</Button>}
              <Button size="sm" variant="destructive" onClick={() => delMut.mutate(n.id)}>Xóa</Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}


