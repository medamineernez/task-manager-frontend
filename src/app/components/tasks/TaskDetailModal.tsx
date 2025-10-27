"use client";

import { useState, useEffect } from "react";
import { Task, TaskHistory, TaskComment } from "@/hooks/types/tasks";
import { apiGetTaskDetail } from "@/lib/tasksApi";
import { useAddComment } from "@/hooks/useAddComment";
import { Loader, Send, X, MessageCircle, Clock, CheckCircle2 } from "lucide-react";

type Props = {
  taskId: number | null;
  isOpen: boolean;
  onClose: () => void;
};

export default function TaskDetailModal({ taskId, isOpen, onClose }: Props) {
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState("");

  const { mutate: addComment, isPending: isAddingComment } = useAddComment();

  useEffect(() => {
    if (!isOpen || !taskId) return;

    const fetchTask = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await apiGetTaskDetail(taskId);
        setTask(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch task");
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [taskId, isOpen]);

  if (!isOpen) return null;

  const getActionLabel = (action: string): string => {
    const actions: Record<string, string> = {
      created: "Created",
      updated: "Updated",
      status_changed: "Status Changed",
      priority_changed: "Priority Changed",
      assigned: "Assigned",
      unassigned: "Unassigned",
      commented: "Commented",
      deleted: "Deleted",
    };
    return actions[action] || action.charAt(0).toUpperCase() + action.slice(1);
  };

  const getPriorityColor = (priority: string): string => {
    switch (priority) {
      case "critical":
        return "bg-red-500/10 text-red-600 border-red-200";
      case "high":
        return "bg-orange-500/10 text-orange-600 border-orange-200";
      case "medium":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-200";
      case "low":
        return "bg-green-500/10 text-green-600 border-green-200";
      default:
        return "bg-blue-500/10 text-blue-600 border-blue-200";
    }
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-600 border-green-200";
      case "in_progress":
        return "bg-blue-500/10 text-blue-600 border-blue-200";
      case "pending":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-200";
      case "cancelled":
        return "bg-red-500/10 text-red-600 border-red-200";
      default:
        return "bg-gray-500/10 text-gray-600 border-gray-200";
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskId || !commentInput.trim()) return;

    const commentText = commentInput;

    addComment(
      { taskId, comment: commentText },
      {
        onSuccess: (newComment) => {
          setCommentInput("");
          if (task) {
            const completeComment: TaskComment = {
              ...newComment,
              comment: commentText,
            };
            setTask({
              ...task,
              comments: [...(task.comments || []), completeComment],
            });
          }
        },
        onError: (err) => {
          setError(err instanceof Error ? err.message : "Failed to add comment");
        },
      }
    );
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[var(--card)] rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-in fade-in duration-300">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-accent/10 to-accent-hover/10 border-b border-[var(--color-border)] p-6 flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-foreground)] mb-2">
              {task?.title || "Task Details"}
            </h2>
            <p className="text-sm text-[var(--color-muted)]">
              View full details, comments, and activity history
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
            <div className="m-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-600 text-sm">
              {error}
            </div>
          )}

          {task && (
            <div className="p-6 space-y-8">
              {/* Task Info Section */}
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-muted)] uppercase mb-2">
                    Description
                  </label>
                  <p className="text-base text-[var(--color-foreground)] leading-relaxed">
                    {task.description || "No description"}
                  </p>
                </div>

                {/* Status & Priority Badges */}
                <div className="flex flex-wrap gap-3">
                  <div className={`px-4 py-2 rounded-lg border font-semibold text-sm ${getStatusColor(task.status.value)}`}>
                    ✓ {task.status.label}
                  </div>
                  <div className={`px-4 py-2 rounded-lg border font-semibold text-sm ${getPriorityColor(task.priority.value)}`}>
                    ⚡ {task.priority.label}
                  </div>
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[var(--background)] p-4 rounded-xl border border-[var(--color-border)]">
                    <p className="text-xs font-semibold text-[var(--color-muted)] uppercase mb-1">Due Date</p>
                    <p className="text-sm font-medium text-[var(--color-foreground)]">
                      {task.due_date ? new Date(task.due_date).toLocaleDateString() : "No due date"}
                    </p>
                  </div>

                  <div className="bg-[var(--background)] p-4 rounded-xl border border-[var(--color-border)]">
                    <p className="text-xs font-semibold text-[var(--color-muted)] uppercase mb-1">Assigned To</p>
                    <p className="text-sm font-medium text-[var(--color-foreground)]">
                      {task.assigned_to?.name || "Unassigned"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Comments Section */}
              <div className="border-t border-[var(--color-border)] pt-8">
                <h3 className="text-lg font-bold text-[var(--color-foreground)] mb-4 flex items-center gap-2">
                  <MessageCircle size={20} className="text-accent" />
                  Comments ({task.comments?.length || 0})
                </h3>

                {/* Comments List */}
                {task.comments && task.comments.length > 0 && (
                  <div className="space-y-4 mb-6">
                    {task.comments.map((comment: TaskComment) => (
                      <div key={comment.id} className="bg-[var(--background)] p-4 rounded-xl border border-[var(--color-border)] hover:border-accent/30 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-semibold text-sm text-[var(--color-foreground)]">{comment.user.name}</p>
                            <p className="text-xs text-[var(--color-muted)]">
                              {new Date(comment.created_at).toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <p className="text-sm text-[var(--color-foreground)] whitespace-pre-wrap break-words">
                          {comment.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add Comment Form */}
                <form onSubmit={handleAddComment} className="space-y-3">
                  <textarea
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="Share your thoughts..."
                    rows={3}
                    disabled={isAddingComment}
                    className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg bg-[var(--background)] text-[var(--color-foreground)] placeholder-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all disabled:opacity-50 resize-none"
                  />
                  <button
                    type="submit"
                    disabled={isAddingComment || !commentInput.trim()}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-accent hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-colors"
                  >
                    {isAddingComment && <Loader size={16} className="animate-spin" />}
                    <Send size={16} />
                    {isAddingComment ? "Posting..." : "Post Comment"}
                  </button>
                </form>
              </div>

              {/* History Timeline Section */}
              {task.history && task.history.length > 0 && (
                <div className="border-t border-[var(--color-border)] pt-8">
                  <h3 className="text-lg font-bold text-[var(--color-foreground)] mb-6 flex items-center gap-2">
                    <Clock size={20} className="text-accent" />
                    Activity History
                  </h3>
                  <div className="space-y-4">
                    {task.history.map((event: TaskHistory, index: number) => (
                      <div key={event.id} className="flex gap-4">
                        {/* Timeline line */}
                        <div className="flex flex-col items-center">
                          <div className="w-3 h-3 rounded-full bg-accent shadow-lg"></div>
                          {index < task.history!.length - 1 && (
                            <div className="w-0.5 h-12 bg-accent/20 mt-2"></div>
                          )}
                        </div>

                        {/* Event content */}
                        <div className="pb-4 flex-1">
                          <div className="bg-[var(--background)] p-3 rounded-lg border border-[var(--color-border)]">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 size={16} className="text-accent" />
                              <span className="font-semibold text-sm text-[var(--color-foreground)]">
                                {getActionLabel(event.action)}
                              </span>
                              <span className="text-xs text-[var(--color-muted)]">
                                by {event.performed_by.name}
                              </span>
                            </div>
                            <p className="text-xs text-[var(--color-muted)] mt-2">
                              {new Date(event.created_at).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
