"use client";
import React, { useMemo } from "react";
import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import KanbanColumn from "./KanbanColumn";
import { Task } from "../../../hooks/types/tasks";
import { useUpdateTaskPriority } from "../../../hooks/useUpdateTaskPriority";
import { Zap, AlertCircle, TrendingDown } from "lucide-react";

type Props = {
  tasks: Task[];
  onPriorityChange?: (taskId: number, newPriority: string) => Promise<void> | void;
  onTaskViewClick?: (taskId: number) => void;
  onTaskEditClick?: (taskId: number) => void;
};

const PRIORITY_ORDER: { key: string; label: string; icon: any; color: string; gradient: string }[] = [
  { key: "high", label: "High", icon: Zap, color: "from-red-500 to-orange-500", gradient: "bg-red-500/10 border-red-500/20" },
  { key: "medium", label: "Medium", icon: AlertCircle, color: "from-yellow-500 to-amber-500", gradient: "bg-yellow-500/10 border-yellow-500/20" },
  { key: "low", label: "Low", icon: TrendingDown, color: "from-green-500 to-emerald-500", gradient: "bg-green-500/10 border-green-500/20" },
];

export default function KanbanBoard({ tasks, onPriorityChange, onTaskViewClick, onTaskEditClick }: Props) {
  const groups = useMemo(() => {
    const map: Record<string, Task[]> = {};
    PRIORITY_ORDER.forEach((p) => (map[p.key] = []));
    tasks.forEach((t) => {
      const key = t.priority?.value ?? "low";
      if (!map[key]) map[key] = [];
      map[key].push(t);
    });
    return map;
  }, [tasks]);

  const mutation = useUpdateTaskPriority();

  const doPriorityChange = async (taskId: number, newPriority: string) => {
    if (onPriorityChange) {
      await onPriorityChange(taskId, newPriority);
      return;
    }
    mutation.mutate({ id: taskId, priority: newPriority });
  };

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const sourceId = result.source.droppableId;
    const destId = result.destination.droppableId;
    if (sourceId === destId) return;
    const draggedTaskId = Number(result.draggableId);
    doPriorityChange(draggedTaskId, destId);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="space-y-6">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[var(--color-foreground)] mb-2">
            Organize by Priority
          </h2>
          <p className="text-[var(--color-muted)]">
            Drag and drop tasks between columns to update their priority
          </p>
        </div>

        {/* Kanban Board */}
        <div className="flex gap-6 overflow-x-auto pb-6 px-1">
          {PRIORITY_ORDER.map((p) => {
            const Icon = p.icon;
            const columnTasks = groups[p.key] ?? [];
            return (
              <div key={p.key} className="flex-1 min-w-[320px] max-w-[420px]">
                {/* Column Header */}
                <div className={`mb-4 p-4 rounded-xl border ${p.gradient} bg-gradient-to-br ${p.color} bg-opacity-5`}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${p.color}`}>
                      <Icon size={18} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-[var(--color-foreground)] text-lg">
                        {p.label} Priority
                      </h3>
                      <p className="text-xs text-[var(--color-muted)]">
                        {columnTasks.length} {columnTasks.length === 1 ? "task" : "tasks"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Column Content */}
                <KanbanColumn 
                  columnId={p.key} 
                  title={p.label} 
                  tasks={columnTasks}
                  onTaskViewClick={onTaskViewClick}
                  onTaskEditClick={onTaskEditClick}
                />
              </div>
            );
          })}
        </div>
      </div>
    </DragDropContext>
  );
}
