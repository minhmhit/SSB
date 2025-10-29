"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/student/schedules", label: "Schedules" },
  { href: "/student/notifications", label: "Notifications" },
];

export function SideNav() {
  const pathname = usePathname();
  return (
    <aside className="hidden md:block md:w-56 lg:w-64 border-r bg-background">
      <nav className="p-3 space-y-1">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "block rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground",
              pathname === item.href && "bg-accent text-accent-foreground"
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}


