"use client";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { getStudentProfile, updateStudentInfo } from "@/features/students/api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";

export default function StudentProfilePage() {
  const { user } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ["student-profile", user?.id],
    queryFn: () => getStudentProfile(user!.id),
    enabled: !!user?.id,
  });
  const form = useForm({ defaultValues: { name: data?.name ?? "", email: data?.email ?? "" } });
  const mutation = useMutation({ mutationFn: updateStudentInfo });
  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Hồ sơ học sinh</h2>
      <form className="space-y-2 max-w-md" onSubmit={form.handleSubmit(async (values) => { await mutation.mutateAsync(values); })}>
        <div>
          <label className="text-sm">Họ tên</label>
          <Input {...form.register("name")} defaultValue={data?.name} disabled={isLoading} />
        </div>
        <div>
          <label className="text-sm">Email</label>
          <Input {...form.register("email")} defaultValue={data?.email} disabled={isLoading} />
        </div>
        <Button type="submit" disabled={mutation.isPending}>Lưu</Button>
      </form>
    </div>
  );
}


