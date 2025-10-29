export function EmptyState({ title = "Không có dữ liệu", description }: { title?: string; description?: string }) {
  return (
    <div className="rounded-md border p-8 text-center">
      <p className="font-medium">{title}</p>
      {description ? <p className="text-sm text-muted-foreground mt-1">{description}</p> : null}
    </div>
  );
}


