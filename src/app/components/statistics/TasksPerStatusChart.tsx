
"use client";

import { PieChart } from "lucide-react";

type TaskStatus = {
  status: string;
  count: number;
};

type Props = {
  data: TaskStatus[];
  isLoading: boolean;
};

const STATUS_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  completed: { bg: "bg-green-500/10", text: "text-green-600", border: "border-green-500" },
  in_progress: { bg: "bg-yellow-500/10", text: "text-yellow-600", border: "border-yellow-500" },
  pending: { bg: "bg-orange-500/10", text: "text-orange-600", border: "border-orange-500" },
  blocked: { bg: "bg-red-500/10", text: "text-red-600", border: "border-red-500" },
  cancelled: { bg: "bg-gray-500/10", text: "text-gray-600", border: "border-gray-500" },
};

const STATUS_LABELS: Record<string, string> = {
  completed: "Completed",
  in_progress: "In Progress",
  pending: "Pending",
  blocked: "Blocked",
  cancelled: "Cancelled",
};

export default function TasksPerStatusChart({ data, isLoading }: Props) {
  const totalTasks = data.reduce((sum, item) => sum + item.count, 0);
  const maxCount = Math.max(...data.map((d) => d.count), 1);

  if (isLoading) {
    return (
      <div className="bg-[var(--card)] border border-[var(--color-border)] rounded-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-lg bg-blue-500/10">
            <PieChart size={24} className="text-blue-600" />
          </div>
          <h3 className="text-lg font-bold text-[var(--color-foreground)]">Tasks per Status</h3>
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-[var(--color-muted)]/20 rounded-lg"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="bg-[var(--card)] border border-[var(--color-border)] rounded-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-lg bg-blue-500/10">
            <PieChart size={24} className="text-blue-600" />
          </div>
          <h3 className="text-lg font-bold text-[var(--color-foreground)]">Tasks per Status</h3>
        </div>
        <div className="flex flex-col items-center justify-center py-12 text-[var(--color-muted)]">
          <PieChart size={48} className="mb-4 opacity-30" />
          <p className="text-center">No task data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[var(--card)] border border-[var(--color-border)] rounded-xl p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-lg bg-blue-500/10">
          <PieChart size={24} className="text-blue-600" />
        </div>
        <h3 className="text-lg font-bold text-[var(--color-foreground)]">Tasks per Status</h3>
      </div>

      <div className="space-y-5">
        {data.map((item) => {
          const colors = STATUS_COLORS[item.status] || {
            bg: "bg-gray-500/10",
            text: "text-gray-600",
            border: "border-gray-500",
          };
          const percentage = totalTasks > 0 ? (item.count / totalTasks) * 100 : 0;
          const barWidth = totalTasks > 0 ? (item.count / maxCount) * 100 : 0;

          return (
            <div key={item.status}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full border-2 ${colors.border}`}></div>
                  <span className={`text-sm font-semibold ${colors.text}`}>
                    {STATUS_LABELS[item.status] || item.status}
                  </span>
                </div>
                <div className="text-right">
                  <span className={`text-lg font-bold ${colors.text}`}>{item.count}</span>
                  <span className="text-xs text-[var(--color-muted)] ml-2">({percentage.toFixed(1)}%)</span>
                </div>
              </div>
              <div className={`w-full h-3 rounded-full ${colors.bg} border border-[var(--color-border)] overflow-hidden`}>
                <div
                  className={`h-full rounded-full transition-all duration-500 bg-gradient-to-r ${
                    {
                      completed: "from-green-400 to-green-600",
                      in_progress: "from-yellow-400 to-yellow-600",
                      pending: "from-orange-400 to-orange-600",
                      blocked: "from-red-400 to-red-600",
                      cancelled: "from-gray-400 to-gray-600",
                    }[item.status] || "from-blue-400 to-blue-600"
                  }`}
                  style={{ width: `${barWidth}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-[var(--color-border)]">
        <div className="text-center">
          <p className="text-sm text-[var(--color-muted)]">Total Tasks</p>
          <p className="text-3xl font-bold text-accent">{totalTasks}</p>
        </div>
      </div>
    </div>
  );
}
