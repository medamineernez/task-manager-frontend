
"use client";
import { useMutation } from "@tanstack/react-query";
import axios from "../lib/axios";
import { TaskComment } from "./types/tasks";

type AddCommentPayload = {
  taskId: number;
  comment: string;
};

export const useAddComment = () => {
  return useMutation<TaskComment, Error, AddCommentPayload>({
    mutationFn: async ({ taskId, comment }: AddCommentPayload) => {
      console.log(`💬 Adding comment to task ${taskId}:`, comment);
      const { data } = await axios.post(`/api/tasks/${taskId}/comments`, {
        comment,
      });
      console.log(`✅ Comment added successfully:`, data);
      return data.data;
    },
  });
};
