
"use client";

import { CheckCircle2, Clock, AlertCircle, Users, TrendingUp, Zap } from "lucide-react";

type KPIData = {
  total_tasks: number;
  completed_tasks: number;
  in_progress_tasks: number;
  pending_tasks: number;
  blocked_tasks: number;
  completion_rate: string;
  active_users: number;
};

type Props = {
  data: KPIData;
  isLoading: boolean;
};

export default function KPICards({ data, isLoading }: Props) {
  const kpis = [
    {
      icon: Zap,
      label: "Total Tasks",
      value: data.total_tasks,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/10",
      textColor: "text-blue-600",
    },
    {
      icon: CheckCircle2,
      label: "Completed",
      value: data.completed_tasks,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/10",
      textColor: "text-green-600",
    },
    {
      icon: Clock,
      label: "In Progress",
      value: data.in_progress_tasks,
      color: "from-yellow-500 to-amber-500",
      bgColor: "bg-yellow-500/10",
      textColor: "text-yellow-600",
    },
    {
      icon: AlertCircle,
      label: "Pending",
      value: data.pending_tasks,
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-500/10",
      textColor: "text-orange-600",
    },
    {
      icon: TrendingUp,
      label: "Completion Rate",
      value: data.completion_rate,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500/10",
      textColor: "text-purple-600",
      isPercentage: true,
    },
    {
      icon: Users,
      label: "Active Users",
      value: data.active_users,
      color: "from-indigo-500 to-blue-500",
      bgColor: "bg-indigo-500/10",
      textColor: "text-indigo-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {kpis.map((kpi, index) => {
        const Icon = kpi.icon;
        return (
          <div
            key={index}
            className={`${kpi.bgColor} border border-[var(--color-border)] rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:scale-105 ${
              isLoading ? "animate-pulse" : ""
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-[var(--color-muted)] mb-1">
                  {kpi.label}
                </p>
                <p className={`text-3xl font-bold ${kpi.textColor}`}>
                  {isLoading ? "—" : kpi.value}
                </p>
              </div>
              <div className={`p-3 rounded-lg bg-gradient-to-br ${kpi.color}`}>
                <Icon size={24} className="text-white" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
