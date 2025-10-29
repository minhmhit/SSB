"use client";
import { useSearchParams } from "next/navigation";
import { LiveMap } from "@/components/map/live-map";
import { RoleGuard } from "@/features/auth/utils/role-guard";
import { KPI } from "@/components/charts/kpi-card";

export default function TrackingMapPage() {
  const params = useSearchParams();
  const busId = params.get("bus_id") || "1";
  const scheduleId = params.get("schedule_id") || undefined;
  return (
    <RoleGuard role="driver">
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <KPI label="Bus" value={`#${busId}`} />
          <KPI label="Schedule" value={scheduleId ? `#${scheduleId}` : "-"} />
          <KPI label="Status" value="Live" color="green" />
        </div>
        <LiveMap busId={busId} scheduleId={scheduleId} />
      </div>
    </RoleGuard>
  );
}


