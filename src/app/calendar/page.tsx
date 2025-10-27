
import { getServerUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import CalendarView from "@/app/components/calendar/CalendarView";
import ThemeToggle from "@/app/components/ThemeToggle";
import LogoutButton from "@/app/components/LogoutButton";

export default async function CalendarPage() {
  const user = await getServerUser();

  if (!user) {
    redirect("/auth/login");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-blue-500/5">
      {/* Header */}
      <div className="border-b border-[var(--color-border)] sticky top-0 z-20 bg-[var(--card)]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-blue-500">
                📅 Calendar
              </h1>
              <p className="text-sm text-[var(--color-muted)] mt-1">
                View and manage your tasks on a calendar. All synced with your tasks.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <LogoutButton />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CalendarView />
      </div>
    </div>
  );
}
