
"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "../lib/axios";
import { TASKS_QUERY_KEY } from "./useTasks";

type CreateTaskPayload = {
  title: string;
  description: string;
  due_date: string;
  priority: string;
  status: string;
};

export const useTaskMutations = () => {
  const qc = useQueryClient();

  const addTaskMutation = useMutation({
    mutationFn: async (payload: CreateTaskPayload) => {
      const { data } = await axios.post("/api/tasks", payload);
      return data;
    },
    onSuccess: () => {
      // Invalidate tasks query to refresh the list
      qc.invalidateQueries({ queryKey: [TASKS_QUERY_KEY] });
    },
    onError: (error) => {
      console.error("Failed to create task:", error);
    },
  });

  return {
    addTask: addTaskMutation.mutate,
    isPending: addTaskMutation.isPending,
    isError: addTaskMutation.isError,
    error: addTaskMutation.error,
  };
};
