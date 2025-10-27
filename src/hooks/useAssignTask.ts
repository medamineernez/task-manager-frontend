
"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "../lib/axios";
import { Task } from "./types/tasks";

type AssignTaskPayload = {
  taskId: number;
  userId: number | null;
};

type QuerySnapshot = {
  queryKey: readonly unknown[];
  data: unknown;
};

type MutationContext = {
  snapshots: QuerySnapshot[];
};

export const useAssignTask = () => {
  const qc = useQueryClient();

  return useMutation<unknown, Error, AssignTaskPayload, MutationContext>({
    mutationFn: async ({ taskId, userId }: AssignTaskPayload) => {
      console.log(`👤 Assigning task ${taskId} to user:`, userId);
      const { data } = await axios.patch(`/api/tasks/${taskId}/assign`, {
        user_id: userId,
      });
      console.log(`✅ Task assigned successfully:`, data);
      return data;
    },
    onMutate: async ({ taskId, userId }: AssignTaskPayload) => {
      await qc.cancelQueries({ queryKey: ["tasks"] });

      const queries = qc.getQueryCache().findAll({ queryKey: ["tasks"] });
      const snapshots: QuerySnapshot[] = [];
      queries.forEach((q) => {
        const data = q.state.data;
        snapshots.push({ queryKey: q.queryKey, data });
        if ((data as { tasks?: Task[] })?.tasks) {
          const newData = {
            ...(data as { tasks: Task[] }),
            tasks: (data as { tasks: Task[] }).tasks.map((t: Task) =>
              t.id === taskId
                ? {
                    ...t,
                    assigned_to: userId ? { id: userId, name: "", email: "" } : null,
                  }
                : t
            ),
          };
          qc.setQueryData(q.queryKey, newData);
        }
      });

      return { snapshots };
    },
    onError: (err: Error, variables: AssignTaskPayload, context: MutationContext | undefined) => {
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
