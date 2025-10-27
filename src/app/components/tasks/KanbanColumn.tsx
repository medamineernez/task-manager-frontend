"use client";
import React from "react";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard";
import { Task } from "../../../hooks/types/tasks";
import { Plus } from "lucide-react";

type Props = {
  columnId: string;
  title: string;
  tasks: Task[];
  gradient?: string;
  onTaskViewClick?: (taskId: number) => void;
  onTaskEditClick?: (taskId: number) => void;
};

export default function KanbanColumn({ 
  columnId, 
  title, 
  tasks, 
  gradient = "bg-blue-500/10 border-blue-500/20",
  onTaskViewClick,
  onTaskEditClick
}: Props) {
  return (
    <Droppable droppableId={columnId} type="TASK">
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.droppableProps}
          className={`p-4 rounded-xl min-h-[400px] transition-all duration-200 border-2 ${
            snapshot.isDraggingOver
              ? `border-accent bg-accent/10 shadow-lg ring-2 ring-accent/50`
              : `border-[var(--color-border)] bg-[var(--card)] hover:bg-[var(--card)]/80`
          }`}
        >
          {/* Drop Zone Indicator */}
          {snapshot.isDraggingOver && (
            <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-accent/20 to-transparent pointer-events-none" />
          )}

          {/* Empty State */}
          {tasks.length === 0 && !snapshot.isDraggingOver && (
            <div className="flex flex-col items-center justify-center min-h-[400px] gap-3">
              <div className="p-3 rounded-lg bg-[var(--color-muted)]/10">
                <Plus size={24} className="text-[var(--color-muted)]" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-[var(--color-muted)]">No tasks</p>
                <p className="text-xs text-[var(--color-muted)]/70">
                  Drag tasks here to add them
                </p>
              </div>
            </div>
          )}

          {/* Empty State During Drag */}
          {tasks.length === 0 && snapshot.isDraggingOver && (
            <div className="flex flex-col items-center justify-center min-h-[400px] gap-3">
              <div className="p-3 rounded-lg bg-accent/20 animate-pulse">
                <Plus size={24} className="text-accent" />
              </div>
              <p className="text-sm font-medium text-accent">Drop here</p>
            </div>
          )}

          {/* Tasks List */}
          <div className="space-y-3 relative z-10">
            {tasks.map((task, index) => (
              <Draggable key={task.id.toString()} draggableId={task.id.toString()} index={index}>
                {(draggableProvided, dragSnapshot) => (
                  <div
                    ref={draggableProvided.innerRef}
                    {...draggableProvided.draggableProps}
                    {...draggableProvided.dragHandleProps}
                    className={`transition-all duration-200 transform ${
                      dragSnapshot.isDragging
                        ? "scale-105 rotate-3 shadow-2xl z-50 opacity-95"
                        : "scale-100 rotate-0 shadow-sm"
                    }`}
                    style={{
                      ...draggableProvided.draggableProps.style,
                      ...(!dragSnapshot.isDragging && {
                        transform: "none",
                      }),
                    }}
                  >
                    <div
                      className={`transition-all duration-200 ${
                        dragSnapshot.isDragging ? "ring-2 ring-accent rounded-lg" : ""
                      }`}
                    >
                      <TaskCard task={task} onViewClick={onTaskViewClick} onEditClick={onTaskEditClick} />
                    </div>
                  </div>
                )}
              </Draggable>
            ))}
          </div>

          {/* Placeholder for drag feedback */}
          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
}
