"use client";

import { useState, useEffect } from "react";
import { Task } from "@/hooks/types/tasks";
import { apiGetTaskDetail } from "@/lib/tasksApi";
import { useUpdateTask } from "@/hooks/useUpdateTask";
import { useAssignTask } from "@/hooks/useAssignTask";
import { useUsers } from "@/hooks/useUsers";
import { Loader, UserPlus, X, Pencil } from "lucide-react";

type Props = {
  taskId: number | null;
  isOpen: boolean;
  onClose: () => void;
};

type UserData = {
  id: number;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
};

export default function TaskEditModal({ taskId, isOpen, onClose }: Props) {
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAssignDropdown, setShowAssignDropdown] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "",
    priority: "",
    due_date: "",
  });

  const { mutate: updateTask, isPending: isUpdating } = useUpdateTask();
  const { mutate: assignTask, isPending: isAssigning } = useAssignTask();
  const { data: availableUsers = [], isLoading: usersLoading, error: usersError } = useUsers();

  useEffect(() => {
    if (!isOpen || !taskId) return;

    const fetchTask = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await apiGetTaskDetail(taskId);
        setTask(data);
        setFormData({
          title: data.title,
          description: data.description || "",
          status: data.status.value,
          priority: data.priority.value,
          due_date: data.due_date ? new Date(data.due_date).toISOString().split("T")[0] : "",
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch task");
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [taskId, isOpen]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskId) return;

    updateTask(
      {
        id: taskId,
        ...formData,
      },
      {
        onSuccess: () => {
          setError(null);
          onClose();
        },
        onError: (err) => {
          setError(err instanceof Error ? err.message : "Failed to update task");
        },
      }
    );
  };

  const handleAssignUser = (userId: number) => {
    if (!taskId) return;

    assignTask(
      { taskId, userId },
      {
        onSuccess: () => {
          setShowAssignDropdown(false);
          apiGetTaskDetail(taskId).then(setTask);
        },
        onError: (err) => {
          setError(err instanceof Error ? err.message : "Failed to assign task");
        },
      }
    );
  };

  const handleUnassignUser = () => {
    if (!taskId) return;

    assignTask(
      { taskId, userId: null },
      {
        onSuccess: () => {
          setShowAssignDropdown(false);
          apiGetTaskDetail(taskId).then(setTask);
        },
        onError: (err) => {
          setError(err instanceof Error ? err.message : "Failed to unassign task");
        },
      }
    );
  };

  if (!isOpen) return null;

  const statusOptions = [
    { value: "pending", label: "Pending" },
    { value: "in_progress", label: "In Progress" },
    { value: "completed", label: "Completed" },
  ];

  const priorityOptions = [
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[var(--card)] rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-in fade-in duration-300">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-accent/10 to-accent-hover/10 border-b border-[var(--color-border)] p-6 flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-foreground)] mb-2 flex items-center gap-2">
              <Pencil size={24} className="text-accent" />
              Edit Task
            </h2>
            <p className="text-sm text-[var(--color-muted)]">
              Update task details, status, and assignments
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[var(--color-muted)]/10 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X size={24} className="text-[var(--color-muted)]" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {loading && (
            <div className="flex flex-col items-center justify-center py-20 text-[var(--color-muted)]">
              <div className="w-8 h-8 border-4 border-accent/20 border-t-accent rounded-full animate-spin mb-4"></div>
              <p className="text-sm">Loading task details…</p>
            </div>
          )}

          {error && (
            <div className="m-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-600 text-sm font-medium">
              {error}
            </div>
          )}

          {task && (
            <div className="p-6 space-y-6">
              {/* Main Form Section */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Title */}
                <div>
                  <label className="block text-sm font-semibold text-[var(--color-foreground)] mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    placeholder="Enter task title"
                    className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg bg-[var(--background)] text-[var(--color-foreground)] placeholder-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-[var(--color-foreground)] mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter task description"
                    rows={4}
                    className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg bg-[var(--background)] text-[var(--color-foreground)] placeholder-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none"
                  />
                </div>

                {/* Status and Priority */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[var(--color-foreground)] mb-2">
                      Status *
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg bg-[var(--background)] text-[var(--color-foreground)] focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    >
                      <option value="">Select Status</option>
                      {statusOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[var(--color-foreground)] mb-2">
                      Priority *
                    </label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg bg-[var(--background)] text-[var(--color-foreground)] focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    >
                      <option value="">Select Priority</option>
                      {priorityOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Due Date */}
                <div>
                  <label className="block text-sm font-semibold text-[var(--color-foreground)] mb-2">
                    Due Date
                  </label>
                  <input
                    type="date"
                    name="due_date"
                    value={formData.due_date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg bg-[var(--background)] text-[var(--color-foreground)] focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-[var(--color-border)]">
                  <button
                    type="submit"
                    disabled={isUpdating || isAssigning}
                    className="flex-1 py-3 bg-accent hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    {isUpdating && <Loader size={16} className="animate-spin" />}
                    {isUpdating ? "Saving..." : "Save Changes"}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={isUpdating || isAssigning}
                    className="flex-1 py-3 bg-[var(--color-muted)]/10 hover:bg-[var(--color-muted)]/20 disabled:opacity-50 disabled:cursor-not-allowed text-[var(--color-foreground)] rounded-lg font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>

              {/* Assignment Section */}
              <div className="border-t border-[var(--color-border)] pt-6">
                <h3 className="text-lg font-bold text-[var(--color-foreground)] mb-4 flex items-center gap-2">
                  <UserPlus size={20} className="text-accent" />
                  Assign Task
                </h3>
                <div className="relative">
                  {task.assigned_to ? (
                    <div className="flex items-center justify-between p-4 bg-accent/10 border-2 border-accent/30 rounded-lg hover:bg-accent/15 transition-colors">
                      <div>
                        <p className="text-sm font-semibold text-[var(--color-foreground)]">
                          {task.assigned_to.name}
                        </p>
                        <p className="text-xs text-[var(--color-muted)]">{task.assigned_to.email}</p>
                      </div>
                      <button
                        onClick={handleUnassignUser}
                        disabled={isAssigning}
                        className="p-2 hover:bg-red-500/20 rounded-lg transition-colors disabled:opacity-50"
                        aria-label="Unassign user"
                      >
                        <X size={18} className="text-red-500" />
                      </button>
                    </div>
                  ) : (
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setShowAssignDropdown(!showAssignDropdown)}
                        disabled={isAssigning}
                        className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-[var(--color-border)] rounded-lg hover:bg-accent/5 hover:border-accent transition-colors disabled:opacity-50"
                      >
                        <UserPlus size={18} className="text-accent" />
                        <span className="text-sm font-semibold text-[var(--color-foreground)]">Assign to User</span>
                      </button>

                      {showAssignDropdown && (
                        <div className="absolute top-full mt-2 w-full bg-[var(--card)] border border-[var(--color-border)] rounded-lg shadow-xl z-10 overflow-hidden max-h-64 overflow-y-auto">
                          {usersLoading ? (
                            <div className="p-4 text-center text-[var(--color-muted)]">
                              <div className="w-4 h-4 border-2 border-accent/20 border-t-accent rounded-full animate-spin mx-auto"></div>
                              <p className="text-xs mt-2">Loading users...</p>
                            </div>
                          ) : usersError ? (
                            <div className="p-4 text-center text-red-500 text-xs">
                              Failed to load users
                            </div>
                          ) : availableUsers.length === 0 ? (
                            <div className="p-4 text-center text-[var(--color-muted)] text-xs">
                              No users available
                            </div>
                          ) : (
                            availableUsers.map((user: UserData) => (
                              <button
                                key={user.id}
                                onClick={() => handleAssignUser(user.id)}
                                disabled={isAssigning}
                                className="w-full px-4 py-3 text-left hover:bg-accent/10 border-b border-[var(--color-border)] last:border-b-0 transition-colors disabled:opacity-50 flex flex-col"
                              >
                                <p className="text-sm font-semibold text-[var(--color-foreground)]">
                                  {user.name}
                                </p>
                                <p className="text-xs text-[var(--color-muted)]">{user.email}</p>
                              </button>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
