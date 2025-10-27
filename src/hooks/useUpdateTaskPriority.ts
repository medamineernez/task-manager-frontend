// hooks/useUpdateTaskPriority.ts
"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "../lib/axios";
import { Task } from "./types/tasks";

type Payload = { id: number; priority: string };

type QuerySnapshot = {
  queryKey: readonly unknown[];
  data: unknown;
};

type MutationContext = {
  snapshots: QuerySnapshot[];
};

export const useUpdateTaskPriority = () => {
  const qc = useQueryClient();

  return useMutation<unknown, Error, Payload, MutationContext>({
    mutationFn: async ({ id, priority }: Payload) => {
      console.log(`⚡ Updating task ${id} priority to:`, priority);
      const { data } = await axios.put(`/api/tasks/${id}`, { priority });
      console.log(`✅ Priority updated successfully:`, data);
      return data;
    },
    onMutate: async ({ id, priority }) => {
      // optimistic update: find all cached pages and update the task priority in place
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
              t.id === id ? { ...t, priority: { value: priority, label: priority } } : t
            ) 
          };
          qc.setQueryData(q.queryKey, newData);
        }
      });

      return { snapshots };
    },
    onError: (err: Error, variables: Payload, context: MutationContext | undefined) => {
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
