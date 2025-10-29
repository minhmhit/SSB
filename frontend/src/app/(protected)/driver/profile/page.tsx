"use client";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { getDriverProfile, updateDriverInfo } from "@/features/drivers/api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";

export default function DriverProfilePage() {
  const { user } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ["driver-profile", user?.id],
    queryFn: () => getDriverProfile(user!.id),
    enabled: !!user?.id,
  });

  const form = useForm({ defaultValues: { name: data?.name ?? "", email: data?.email ?? "" } });

  const mutation = useMutation({ mutationFn: updateDriverInfo });

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Hồ sơ tài xế</h2>
      <form
        className="space-y-2 max-w-md"
        onSubmit={form.handleSubmit(async (values) => {
          await mutation.mutateAsync(values);
        })}
      >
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


