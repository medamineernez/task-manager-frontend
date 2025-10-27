"use client";

import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTasks } from "@/hooks/useTasks";
import { Task } from "@/hooks/types/tasks";
import TaskDetailModal from "../tasks/TaskDetailModal";
import CalendarGrid from "./CalendarGrid";

export default function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 9, 1)); // October 2025
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const { data: tasksData, isLoading, error } = useTasks(currentPage);

  const allTasks = useMemo(() => {
    if (!tasksData?.tasks) return [];
    return tasksData.tasks;
  }, [tasksData]);

  const tasksByDate = useMemo(() => {
    const grouped: Record<string, Task[]> = {};
    
    console.log("Processing tasks for calendar...", {
      totalTasks: allTasks.length,
      tasksWithDueDate: allTasks.filter(t => t.due_date).length
    });
    
    allTasks.forEach((task) => {
      if (task.due_date) {
        try {
          
          let dateStr = "";
          if (typeof task.due_date === "string") {
            dateStr = task.due_date.includes(" ")
              ? task.due_date.split(" ")[0]
              : task.due_date.split("T")[0]; 
          } else if (task.due_date && task?.due_date!==null && task?.due_date instanceof Date) {
            // If it's already a Date object
            dateStr = task.due_date.toISOString().split("T")[0];
          }

          // Validate dateStr format
          if (dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
            if (!grouped[dateStr]) {
              grouped[dateStr] = [];
            }
            grouped[dateStr].push(task);
            console.log(`Task "${task.title}" assigned to ${dateStr}`);
          } else {
            console.warn(`Invalid date format for "${task.title}": ${task.due_date}`);
          }
        } catch (e) {
          console.warn(" Invalid due date format:", task.due_date, task.title);
        }
      }
    });

    console.log("📅 Final calendar grouping:", Object.keys(grouped).length, "dates with tasks");
    return grouped;
  }, [allTasks]);

  const handlePrevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  const handleTaskClick = (taskId: number) => {
    setSelectedTaskId(taskId);
    setIsModalOpen(true);
  };

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <div className="bg-[var(--card)] rounded-lg p-6 shadow-sm">
        {/* Month Navigation */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[var(--color-foreground)]">
            {monthName}
          </h2>
          <div className="flex gap-2">
            <button
              onClick={handlePrevMonth}
              className="p-2 hover:bg-accent/10 rounded-lg transition-colors"
              aria-label="Previous month"
            >
              <ChevronLeft size={20} className="text-accent" />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-2 hover:bg-accent/10 rounded-lg transition-colors"
              aria-label="Next month"
            >
              <ChevronRight size={20} className="text-accent" />
            </button>
          </div>
        </div>

        {isLoading && (
          <div className="text-center py-12 text-[var(--color-muted)]">
            Loading tasks...
          </div>
        )}

        {error && (
          <div className="text-center py-12 text-red-500">
            Error loading tasks. Please try again.
          </div>
        )}

        {!isLoading && !error && (
          <>
            {allTasks.length > 0 && (
              <div className="mb-4 p-3 bg-blue-500/5 border border-blue-500/20 rounded-lg text-xs text-[var(--color-muted)]">
                <strong>Calendar Info:</strong> {allTasks.length} total tasks found
                {Object.keys(tasksByDate).length > 0 && (
                  <span>, {Object.keys(tasksByDate).length} dates with tasks</span>
                )}
              </div>
            )}
            
            <CalendarGrid
              currentDate={currentDate}
              tasksByDate={tasksByDate}
              onTaskClick={handleTaskClick}
            />
          </>
        )}
      </div>

      <TaskDetailModal
        taskId={selectedTaskId}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedTaskId(null);
        }}
      />
    </>
  );
}
