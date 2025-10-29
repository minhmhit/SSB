"use client";
import * as React from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export type Column<T> = {
  key: keyof T | string;
  header: string;
  render?: (row: T) => React.ReactNode;
  className?: string;
};

type DataTableProps<T> = {
  data: T[];
  columns: Column<T>[];
  total?: number;
  page: number;
  pageSize: number;
  onPageChange?: (page: number) => void;
  onSearchChange?: (q: string) => void;
  isLoading?: boolean;
  error?: string | null;
  actions?: React.ReactNode;
};

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  total = 0,
  page,
  pageSize,
  onPageChange,
  onSearchChange,
  isLoading,
  error,
  actions,
}: DataTableProps<T>) {
  const [query, setQuery] = React.useState("");

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <Input
          placeholder="Tìm kiếm..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            onSearchChange?.(e.target.value);
          }}
          className="max-w-xs"
        />
        <div className="flex items-center gap-2">{actions}</div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((c) => (
                <TableHead key={String(c.key)} className={c.className}>
                  {c.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  {columns.map((c) => (
                    <TableCell key={String(c.key)}>
                      <Skeleton className="h-4 w-24" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : error ? (
              <TableRow>
                <TableCell colSpan={columns.length}>
                  <div className="text-sm text-red-500">{error}</div>
                </TableCell>
              </TableRow>
            ) : data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length}>
                  <div className="text-sm text-muted-foreground">Không có dữ liệu</div>
                </TableCell>
              </TableRow>
            ) : (
              data.map((row, idx) => (
                <TableRow key={idx}>
                  {columns.map((c) => (
                    <TableCell key={String(c.key)} className={c.className}>
                      {c.render ? c.render(row) : String(row[c.key as keyof T] ?? "")}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-end gap-2">
        <Button variant="outline" size="sm" onClick={() => onPageChange?.(Math.max(1, page - 1))} disabled={page <= 1}>
          Trang trước
        </Button>
        <div className="text-sm text-muted-foreground">
          Trang {page} / {Math.max(1, Math.ceil(total / pageSize))}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange?.(page + 1)}
          disabled={page >= Math.ceil(total / pageSize)}
        >
          Trang sau
        </Button>
      </div>
    </div>
  );
}


