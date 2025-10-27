
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, CheckSquare, Calendar, BarChart3 } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export default function Navigation() {
  const pathname = usePathname();
  const { isAuthenticated, isCheckingAuth } = useAuthStore();
  const [isMounted, setIsMounted] = useState(false);

  // Ensure component is mounted on client before checking auth
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const isActive = (path: string) => pathname === path;

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/tasks", label: "Tasks", icon: CheckSquare },
    { href: "/calendar", label: "Calendar", icon: Calendar },
    { href: "/statistics", label: "Statistics", icon: BarChart3 },
  ];

  // Don't render navigation if not authenticated
  if (!isMounted || isCheckingAuth || !isAuthenticated) {
    return null;
  }

  return (
    <nav className="bg-[var(--card)] border-b border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center gap-2 px-4 py-4 font-medium transition-colors
                  border-b-2 
                  ${
                    active
                      ? "text-accent border-accent"
                      : "text-[var(--color-muted)] border-transparent hover:text-[var(--color-foreground)]"
                  }
                `}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
