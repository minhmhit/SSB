import { Card, CardContent } from "@/components/ui/card";

export function KPI({ label, value, color }: { label: string; value: string | number; color?: "green" | "red" | "blue" }) {
  const colorClass = color === "green" ? "text-green-600" : color === "red" ? "text-red-600" : "text-blue-600";
  return (
    <Card>
      <CardContent className="py-4">
        <div className="text-sm text-muted-foreground">{label}</div>
        <div className={`text-2xl font-semibold ${colorClass}`}>{value}</div>
      </CardContent>
    </Card>
  );
}


