
"use client";

import { Task } from "@/hooks/types/tasks";

type Props = {
  day: number;
  isCurrentMonth: boolean;
  tasks: Task[];
  onTaskClick: (taskId: number) => void;
};

export default function CalendarDay({
  day,
  isCurrentMonth,
  tasks,
  onTaskClick,
}: Props) {
  const getPriorityColor = (priority: string): string => {
    console.log("priorityqqqqqqqqqqqqqqqqqq", priority);
    switch (priority) {
      case "critical":
        return "bg-red-500/20 text-red-700 border-red-500/30";
      case "high":
        return "bg-orange-500/20 text-orange-700 border-orange-500/30";
      case "medium":
        return "bg-yellow-500/20 text-yellow-700 border-yellow-500/30";
      case "low":
        return "bg-green-500/20 text-green-700 border-green-500/30";
      default:
        return "bg-blue-500/20 text-blue-700 border-blue-500/30";
    }
  };

  const getPriorityDot = (priority: string): string => {
    switch (priority) {
      case "critical":
        return "bg-red-500";
      case "high":
        return "bg-orange-500";
      case "medium":
        return "bg-yellow-500";
      case "low":
        return "bg-green-500";
      default:
        return "bg-blue-500";
    }
  };

  const highestPriorityTask = tasks.length > 0
    ? tasks.reduce((highest, current) => {
        const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
        const currentValue =
          priorityOrder[current.priority.value as keyof typeof priorityOrder] || 0;
        const highestValue =
          priorityOrder[
            highest.priority.value as keyof typeof priorityOrder
          ] || 0;
        return currentValue > highestValue ? current : highest;
      })
    : null;

  const getTaskCountBadgeColor = (count: number): string => {
    if (count >= 3) return "bg-red-500 text-white";
    if (count === 2) return "bg-orange-500 text-white";
    return "bg-accent text-white";
  };

  return (
    <div
      className={`
        min-h-24 p-2 rounded-lg border transition-all relative
        ${
          isCurrentMonth
            ? "bg-[var(--background)] border-[var(--color-border)] hover:shadow-md hover:border-accent"
            : "bg-[var(--background)]/50 border-[var(--color-border)]/50 text-[var(--color-muted)]"
        }
      `}
    >
      <div className="flex items-start justify-between gap-2 mb-1">
        <div className="font-semibold text-sm">{day}</div>

        {tasks.length > 0 && (
          <div className="flex items-center gap-1">
            {highestPriorityTask && (
              <div
                className={`w-2 h-2 rounded-full ${getPriorityDot(
                  highestPriorityTask.priority.value
                )}`}
                title={`Highest priority: ${highestPriorityTask.priority.label}`}
              />
            )}

            {tasks.length > 0 && (
              <span
                className={`inline-flex items-center justify-center w-5 h-5 text-xs font-bold rounded-full ${getTaskCountBadgeColor(
                  tasks.length
                )}`}
                title={`${tasks.length} task${tasks.length !== 1 ? "s" : ""}`}
              >
                {tasks.length}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Tasks list */}
      <div className="space-y-1">
        {tasks.slice(0, 2).map((task) => (
          <button
            key={task.id}
            onClick={() => onTaskClick(task.id)}
            className={`
              w-full text-left text-xs p-1 rounded border transition-all
              ${getPriorityColor(task.priority.value)}
              hover:shadow-md hover:scale-105 truncate
            `}
            title={task.title}
          >
            <div className="flex items-center gap-1">
              <div
                className={`w-1.5 h-1.5 rounded-full ${getPriorityDot(
                  task.priority.value
                )}`}
              />
              <span className="truncate">{task.title}</span>
            </div>
          </button>
        ))}

        {tasks.length > 2 && (
          <button
            onClick={() => {
              onTaskClick(tasks[0].id);
            }}
            className="text-xs px-1 py-0.5 text-[var(--color-muted)] hover:text-accent transition-colors cursor-pointer font-medium"
            title="Click to see all tasks"
          >
            +{tasks.length - 2} more
          </button>
        )}
      </div>

      {tasks.length >= 3 && isCurrentMonth && (
        <div
          className="absolute top-0 right-0 bottom-0 left-0 rounded-lg pointer-events-none"
          style={{
            background: "radial-gradient(circle at top-right, rgba(239, 68, 68, 0.05), transparent)",
          }}
        />
      )}
    </div>
  );
}
