// hooks/useTasks.ts
"use client";
import { useQuery } from "@tanstack/react-query";
import axios from "../lib/axios";
import { TasksData, TasksResponse } from "../hooks/types/tasks";

export const TASKS_QUERY_KEY = "tasks";

export const fetchTasksPage = async (page = 1, search?: string): Promise<TasksData> => {
  const searchParam = search ? `&search=${encodeURIComponent(search)}` : '';
  const res = await axios.get<TasksResponse>(`/api/tasks?page=${page}${searchParam}`);
  if (!res.data || !res.data.data) throw new Error(res.data?.message ?? "Failed to fetch tasks");
  return res.data.data;
};

export const useTasks = (page: number, search?: string) => {
  return useQuery({
    queryKey: [TASKS_QUERY_KEY, page, search],
    queryFn: () => fetchTasksPage(page, search),
    staleTime: 1000 * 30, // 30s
  });
};
