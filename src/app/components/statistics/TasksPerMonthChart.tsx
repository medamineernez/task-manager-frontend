
"use client";

import { BarChart3 } from "lucide-react";

type MonthData = {
  month: string;
  count: number;
};

type Props = {
  data: MonthData[];
  isLoading: boolean;
};

export default function TasksPerMonthChart({ data, isLoading }: Props) {
  const maxCount = Math.max(...data.map((d) => d.count), 1);

  const formatMonth = (monthStr: string): string => {
    try {
      const [year, month] = monthStr.split("-");
      const date = new Date(parseInt(year), parseInt(month) - 1);
      return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
    } catch {
      return monthStr;
    }
  };

  if (isLoading) {
    return (
      <div className="bg-[var(--card)] border border-[var(--color-border)] rounded-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-lg bg-purple-500/10">
            <BarChart3 size={24} className="text-purple-600" />
          </div>
          <h3 className="text-lg font-bold text-[var(--color-foreground)]">
            Tasks per Month (Trend)
          </h3>
        </div>
        <div className="space-y-3">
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
          <div className="p-3 rounded-lg bg-purple-500/10">
            <BarChart3 size={24} className="text-purple-600" />
          </div>
          <h3 className="text-lg font-bold text-[var(--color-foreground)]">
            Tasks per Month (Trend)
          </h3>
        </div>
        <div className="flex flex-col items-center justify-center py-12 text-[var(--color-muted)]">
          <BarChart3 size={48} className="mb-4 opacity-30" />
          <p className="text-center">No monthly data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[var(--card)] border border-[var(--color-border)] rounded-xl p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 rounded-lg bg-purple-500/10">
          <BarChart3 size={24} className="text-purple-600" />
        </div>
        <h3 className="text-lg font-bold text-[var(--color-foreground)]">
          Tasks per Month (Trend)
        </h3>
      </div>

      <div className="space-y-6">
        {data.map((item, index) => {
          const barHeight = data.length > 0 ? (item.count / maxCount) * 100 : 0;

          return (
            <div key={`${item.month}-${index}`} className="flex items-end gap-4">
              {/* Month Label */}
              <div className="w-32">
                <p className="text-sm font-semibold text-[var(--color-foreground)]">
                  {formatMonth(item.month)}
                </p>
              </div>

              {/* Bar */}
              <div className="flex-1 flex items-end gap-3">
                <div className="flex-1 bg-gradient-to-t from-purple-500 to-purple-400 rounded-t-lg transition-all duration-500 hover:shadow-lg" style={{ height: `${Math.max(barHeight, 20)}px` }}></div>
                <div className="text-right min-w-12">
                  <p className="text-lg font-bold text-purple-600">{item.count}</p>
                  <p className="text-xs text-[var(--color-muted)]">tasks</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <div className="mt-8 pt-8 border-t border-[var(--color-border)] grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-xs text-[var(--color-muted)] uppercase mb-1">Total</p>
          <p className="text-2xl font-bold text-accent">
            {data.reduce((sum, item) => sum + item.count, 0)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-[var(--color-muted)] uppercase mb-1">Average</p>
          <p className="text-2xl font-bold text-accent">
            {Math.round(data.reduce((sum, item) => sum + item.count, 0) / data.length)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-[var(--color-muted)] uppercase mb-1">Peak</p>
          <p className="text-2xl font-bold text-accent">{maxCount}</p>
        </div>
      </div>
    </div>
  );
}
