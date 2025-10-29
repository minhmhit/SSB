"use client";
import { useMutation } from "@tanstack/react-query";
import { updateLocation } from "@/features/drivers/api";
import { Button } from "@/components/ui/button";

export default function DriverTrackingPage() {
  const mut = useMutation({ mutationFn: updateLocation });

  async function sendLocation() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      mut.mutate({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    });
  }

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Cập nhật vị trí</h2>
      <Button onClick={sendLocation} disabled={mut.isPending}>Gửi vị trí hiện tại</Button>
    </div>
  );
}


