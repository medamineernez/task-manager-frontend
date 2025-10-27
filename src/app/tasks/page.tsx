// app/tasks/page.tsx
"use client";
import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useTasks } from "../../hooks/useTasks";
import KanbanBoard from "../components/tasks/KanbanBoard";
import PaginationControls from "../components/tasks/PaginationControls";
import AddTaskModal from "../components/tasks/AddTaskModal";
import TaskDetailModal from "../components/tasks/TaskDetailModal";
import TaskEditModal from "../components/tasks/TaskEditModal";
import SearchBar from "../components/tasks/SearchBar";
import { TasksData } from "../../hooks/types/tasks";

const queryClient = new QueryClient();

export default function TasksPageClientWrapper() {
  return (
    <QueryClientProvider client={queryClient}>
      <TasksPage />
    </QueryClientProvider>
  );
}

function TasksPage() {
  const [page, setPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewModalTaskId, setViewModalTaskId] = useState<number | null>(null);
  const [editModalTaskId, setEditModalTaskId] = useState<number | null>(null);
  const { data, isLoading, isError, error, isFetching } = useTasks(page, searchQuery);
  

  const tasksData: TasksData | undefined = data;

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPage(1); // Reset to first page when searching
  };

  return (
    <>
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex flex-col">
        {/* Header */}
        <header className="border-b border-[var(--color-border)] sticky top-0 z-20 bg-[var(--card)]/80 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
                  Tasks
                </h1>
                <p className="text-sm text-[var(--color-muted)] mt-1">
                  Manage and organize all your tasks
                </p>
              </div>
              {isFetching && (
                <div className="flex items-center gap-2 text-sm text-[var(--color-muted)]">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                  Refreshing...
                </div>
              )}
            </div>
            
            {/* Search Bar */}
            <div className="flex items-center justify-between">
              <SearchBar 
                onSearch={handleSearch}
                placeholder="Search tasks by title, description, or status..."
                initialValue={searchQuery}
              />
              {searchQuery && (
                <div className="ml-4 text-sm text-[var(--color-muted)]">
                  {tasksData ? `${tasksData.meta.total} result${tasksData.meta.total !== 1 ? 's' : ''}` : ''}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content */}
        <section className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
          {isLoading && (
            <div className="text-center py-20 text-[var(--color-muted)]">
              <div className="inline-block">
                <div className="w-8 h-8 border-4 border-accent/20 border-t-accent rounded-full animate-spin mb-4"></div>
                <p className="text-lg">Loading tasks…</p>
              </div>
            </div>
          )}

          {isError && (
            <div className="text-center py-20">
              <div className="inline-block bg-red-500/10 border border-red-500/20 rounded-lg p-6">
                <p className="text-red-500 font-semibold mb-2">Error loading tasks</p>
                <p className="text-sm text-[var(--color-muted)]">
                  {(error)?.message ?? "Unknown error"}
                </p>
              </div>
            </div>
          )}

          {tasksData && tasksData.tasks.length === 0 && !isLoading && (
            <div className="text-center py-20">
              <div className="inline-block">
                <div className="text-6xl mb-4">{searchQuery ? "🔍" : "📭"}</div>
                <p className="text-lg text-[var(--color-muted)] mb-6">
                  {searchQuery ? `No tasks found for "${searchQuery}"` : "No tasks found"}
                </p>
                <p className="text-sm text-[var(--color-muted)] max-w-sm">
                  {searchQuery 
                    ? "Try adjusting your search terms or create a new task"
                    : "Get started by creating your first task using the floating action button"
                  }
                </p>
              </div>
            </div>
          )}

          {tasksData && tasksData.tasks.length > 0 && (
            <>
              <KanbanBoard 
                tasks={tasksData.tasks}
                onTaskViewClick={setViewModalTaskId}
                onTaskEditClick={setEditModalTaskId}
              />

              <div className="mt-8">
                <PaginationControls
                  current={tasksData.meta.current_page}
                  last={tasksData.meta.last_page}
                  onChange={(p) => setPage(p)}
                />
              </div>
            </>
          )}
        </section>
      </main>

      {/* Modals - Rendered Outside KanbanBoard */}
      <TaskDetailModal
        taskId={viewModalTaskId}
        isOpen={viewModalTaskId !== null}
        onClose={() => setViewModalTaskId(null)}
      />

      <TaskEditModal
        taskId={editModalTaskId}
        isOpen={editModalTaskId !== null}
        onClose={() => setEditModalTaskId(null)}
      />

      {/* Add Task Modal - Floating Action Button */}
      <AddTaskModal />
    </>
  );
}
