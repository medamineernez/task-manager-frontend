
"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "../lib/axios";
import { Task } from "./types/tasks";

type UpdateTaskPayload = {
  id: number;
  title?: string;
  description?: string;
  status?: string;
  priority?: string;
  due_date?: string;
  assigned_to?: number | null;
};

type QuerySnapshot = {
  queryKey: readonly unknown[];
  data: unknown;
};

type MutationContext = {
  snapshots: QuerySnapshot[];
};

export const useUpdateTask = () => {
  const qc = useQueryClient();

  return useMutation<unknown, Error, UpdateTaskPayload, MutationContext>({
    mutationFn: async ({ id, ...updates }: UpdateTaskPayload) => {
      console.log(`🔄 Updating task ${id} with:`, updates);
      const { data } = await axios.put(`/api/tasks/${id}`, updates);
      console.log(`✅ Task ${id} updated successfully:`, data);
      return data;
    },
    onMutate: async ({ id, ...updates }: UpdateTaskPayload) => {
      // optimistic update: find all cached pages and update the task in place
      await qc.cancelQueries({ queryKey: ["tasks"] });

      // mutate each matching cached entry manually
      const queries = qc.getQueryCache().findAll({ queryKey: ["tasks"] });
      const snapshots: QuerySnapshot[] = [];
      queries.forEach((q) => {
        const data = q.state.data;
        snapshots.push({ queryKey: q.queryKey, data });
        if ((data as { tasks?: Task[] })?.tasks) {
          const newData = {
            ...(data as { tasks: Task[] }),
            tasks: (data as { tasks: Task[] }).tasks.map((t: Task) =>
              t.id === id ? { ...t, ...updates } : t
            ),
          };
          qc.setQueryData(q.queryKey, newData);
        }
      });

      return { snapshots };
    },
    onError: (err: Error, variables: UpdateTaskPayload, context: MutationContext | undefined) => {
      // rollback
      if (context?.snapshots) {
        context.snapshots.forEach((s: QuerySnapshot) => {
          qc.setQueryData(s.queryKey, s.data);
        });
      }
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};
