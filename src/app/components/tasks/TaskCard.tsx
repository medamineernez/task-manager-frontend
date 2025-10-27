"use client";
import { Eye, Edit } from "lucide-react";
import { Task } from "../../../hooks/types/tasks";

type Props = {
  task: Task;
  onViewClick?: (taskId: number) => void;
  onEditClick?: (taskId: number) => void;
};

export default function TaskCard({ task, onViewClick, onEditClick }: Props) {
  return (
    <article
      className="card mb-3 cursor-pointer hover:shadow-md hover:bg-accent/5 transition-all"
      role="article"
      aria-label={`task-${task.id}`}
      style={{ padding: "0.75rem" }}
    >
      <div className="flex justify-between items-start gap-2">
        <div>
          <h4 className="text-sm font-semibold text-[var(--color-foreground)]">
            {task.title}
          </h4>
          <p className="text-xs text-[var(--color-muted)] line-clamp-2">
            {task.description ?? ""}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEditClick?.(task.id)}
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors"
            aria-label={`Edit ${task.title}`}
          >
            <Edit size={18} />
          </button>
          <button
            onClick={() => onViewClick?.(task.id)}
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors"
            aria-label={`View details of ${task.title}`}
          >
            <Eye size={18} />
          </button>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between text-xs text-[var(--color-muted)]">
        <div>{task.assigned_to ? task.assigned_to.name : "Unassigned"}</div>
        <div>{task.due_date ? new Date(task.due_date).toLocaleDateString() : ""}</div>
      </div>
    </article>
  );
}