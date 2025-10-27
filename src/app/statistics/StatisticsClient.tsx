
"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useKPIs, useTasksPerStatus, useTasksPerMonth } from "@/hooks/useStatistics";
import KPICards from "../components/statistics/KPICards";
import TasksPerStatusChart from "../components/statistics/TasksPerStatusChart";
import TasksPerMonthChart from "../components/statistics/TasksPerMonthChart";
import { RefreshCw, BarChart3 } from "lucide-react";

const queryClient = new QueryClient();

function StatisticsContent() {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { data: kpisData, isLoading: kpisLoading, error: kpisError, refetch: refetchKPIs } = useKPIs();
  const { data: statusData, isLoading: statusLoading, error: statusError, refetch: refetchStatus } = useTasksPerStatus();
  const { data: monthData, isLoading: monthLoading, error: monthError, refetch: refetchMonth } = useTasksPerMonth();

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([
        refetchKPIs(),
        refetchStatus(),
        refetchMonth(),
      ]);
    } finally {
      setIsRefreshing(false);
    }
  };

  const allLoading = kpisLoading || statusLoading || monthLoading;
  const hasError = kpisError || statusError || monthError;

  return (
    <>
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex flex-col">
        {/* Header */}
        <header className="border-b border-[var(--color-border)] sticky top-0 z-20 bg-[var(--card)]/80 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent flex items-center gap-3">
                  <BarChart3 size={36} className="text-accent" />
                  Statistics & Analytics
                </h1>
                <p className="text-sm text-[var(--color-muted)] mt-1">
                  Track project performance and task metrics
                </p>
              </div>
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="p-3 hover:bg-accent/10 rounded-lg transition-colors disabled:opacity-50"
                aria-label="Refresh statistics"
              >
                <RefreshCw
                  size={24}
                  className={`text-accent transition-transform ${isRefreshing ? "animate-spin" : ""}`}
                />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <section className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
          {/* Error State */}
          {hasError && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-600 text-sm font-medium">
              ⚠️ Error loading statistics. Please try refreshing the page.
            </div>
          )}

          {/* KPI Cards */}
          {kpisData ? (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[var(--color-foreground)] mb-6">Key Performance Indicators</h2>
              <KPICards data={kpisData} isLoading={kpisLoading} />
            </div>
          ) : null}

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Tasks per Status */}
            <TasksPerStatusChart data={statusData || []} isLoading={statusLoading} />

            {/* Tasks per Month */}
            <TasksPerMonthChart data={monthData || []} isLoading={monthLoading} />
          </div>

          {/* Empty State */}
          {!allLoading && !kpisData && !statusData && !monthData && (
            <div className="text-center py-20">
              <div className="inline-block">
                <div className="text-6xl mb-4">📊</div>
                <p className="text-lg text-[var(--color-muted)] mb-6">No statistics available</p>
                <p className="text-sm text-[var(--color-muted)] max-w-sm mx-auto">
                  Start creating tasks to see statistics and analytics
                </p>
              </div>
            </div>
          )}
        </section>
      </main>
    </>
  );
}

export default function StatisticsPageClient() {
  return (
    <QueryClientProvider client={queryClient}>
      <StatisticsContent />
    </QueryClientProvider>
  );
}
