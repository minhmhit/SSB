"use client";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { DataTable, Column } from "@/components/common/data-table";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PageHeader } from "@/components/common/page-header";
import { createUser, deleteUser, listUsers, updateUser } from "@/features/users/api";
import type { UserDTO } from "@/features/users/types";

const schema = z.object({
  name: z.string().min(2, "Nhập tên"),
  email: z.string().email("Email không hợp lệ"),
  role: z.enum(["admin", "driver", "student"]),
  password: z.string().min(6, "Tối thiểu 6 ký tự").optional(),
});

export default function AdminUsersPage() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const pageSize = 10;
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<UserDTO | null>(null);
  const [delId, setDelId] = useState<string | number | null>(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ["users", { page, pageSize, q }],
    queryFn: () => listUsers({ page, pageSize, q }),
  });

  const createMut = useMutation({
    mutationFn: (payload: any) => createUser(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
  });
  const updateMut = useMutation({
    mutationFn: (vars: { id: any; payload: any }) => updateUser(vars.id, vars.payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
  });
  const deleteMut = useMutation({
    mutationFn: (id: any) => deleteUser(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
  });

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", role: "student", password: "" },
  });

  function openCreate() {
    setEditing(null);
    form.reset({ name: "", email: "", role: "student", password: "" });
    setOpen(true);
  }

  function openEdit(u: UserDTO) {
    setEditing(u);
    form.reset({ name: u.name, email: u.email, role: u.role, password: "" });
    setOpen(true);
  }

  async function onSubmit(values: z.infer<typeof schema>) {
    if (editing) {
      await updateMut.mutateAsync({ id: editing.id, payload: { name: values.name, email: values.email, role: values.role } });
    } else {
      await createMut.mutateAsync(values);
    }
    setOpen(false);
  }

  const columns: Column<UserDTO>[] = [
    { key: "id", header: "ID" },
    { key: "name", header: "Họ tên" },
    { key: "email", header: "Email" },
    { key: "role", header: "Vai trò" },
    {
      key: "actions",
      header: "",
      render: (row) => (
        <div className="flex gap-2 justify-end">
          <Button variant="outline" size="sm" onClick={() => openEdit(row)}>Sửa</Button>
          <Button variant="destructive" size="sm" onClick={() => setDelId(row.id)}>Xóa</Button>
        </div>
      ),
      className: "w-[160px] text-right",
    },
  ];

  return (
    <div className="space-y-4">
      <PageHeader title="Người dùng" description="Quản trị tài khoản" />
      <DataTable<UserDTO>
        data={data?.items ?? []}
        columns={columns}
        total={data?.total ?? 0}
        page={page}
        pageSize={pageSize}
        onPageChange={setPage}
        onSearchChange={setQ}
        isLoading={isLoading}
        error={(error as any)?.message ?? null}
        actions={<Button onClick={openCreate}>Thêm</Button>}
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Sửa người dùng" : "Thêm người dùng"}</DialogTitle>
          </DialogHeader>
          <form className="space-y-3" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="space-y-1">
              <label className="text-sm" htmlFor="name">Họ tên</label>
              <Input id="name" {...form.register("name")} />
              {form.formState.errors.name && <p className="text-xs text-red-500">{String(form.formState.errors.name.message)}</p>}
            </div>
            <div className="space-y-1">
              <label className="text-sm" htmlFor="email">Email</label>
              <Input id="email" type="email" {...form.register("email")} />
              {form.formState.errors.email && <p className="text-xs text-red-500">{String(form.formState.errors.email.message)}</p>}
            </div>
            <div className="space-y-1">
              <label className="text-sm" htmlFor="role">Vai trò</label>
              <Input id="role" placeholder="student | driver | admin" {...form.register("role")} />
            </div>
            {!editing && (
              <div className="space-y-1">
                <label className="text-sm" htmlFor="password">Mật khẩu</label>
                <Input id="password" type="password" {...form.register("password")} />
                {form.formState.errors.password && <p className="text-xs text-red-500">{String(form.formState.errors.password.message)}</p>}
              </div>
            )}
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Hủy</Button>
              <Button type="submit" disabled={createMut.isPending || updateMut.isPending}>
                {editing ? "Lưu" : "Tạo"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={delId !== null}
        onOpenChange={(v) => !v && setDelId(null)}
        title="Xóa người dùng"
        description="Hành động này không thể hoàn tác"
        onConfirm={async () => {
          if (delId == null) return;
          await deleteMut.mutateAsync(delId);
          setDelId(null);
        }}
      />
    </div>
  );
}


