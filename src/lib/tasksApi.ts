// lib/tasksApi.ts
import axios from "./axios";
import { Task, TaskComment } from "@/hooks/types/tasks";

export const apiCreateTask = async (payload: {
  title: string;
  description: string;
  due_date: string;
  priority: string;
  status: string;
}) => {
  try {
    const response = await axios.post("/api/tasks", payload);
    console.log("✅ Task created successfully:", response.data);
    return response.data;
  } catch (error) {
    console.error("❌ Failed to create task:", error);
    throw error;
  }
};

export const apiGetTaskDetail = async (id: number): Promise<Task> => {
  try {
    const response = await axios.get(`/api/tasks/${id}`);
    console.log("✅ Task detail fetched:", response.data);
    return response.data.data;
  } catch (error) {
    console.error("❌ Failed to fetch task detail:", error);
    throw error;
  }
};

export const apiAssignTask = async (taskId: number, userId: number | null): Promise<Task> => {
  try {
    const response = await axios.patch(`/api/tasks/${taskId}/assign`, {
      user_id: userId,
    });
    console.log("✅ Task assigned successfully:", response.data);
    return response.data.data;
  } catch (error) {
    console.error("❌ Failed to assign task:", error);
    throw error;
  }
};

export const apiAddComment = async (taskId: number, comment: string): Promise<TaskComment> => {
  try {
    const response = await axios.post(`/api/tasks/${taskId}/comments`, {
      comment,
    });
    console.log("✅ Comment added successfully:", response.data);
    return response.data.data;
  } catch (error) {
    console.error("❌ Failed to add comment:", error);
    throw error;
  }
};

export const apiGetKPIs = async () => {
  try {
    const response = await axios.get("/api/statistics/kpis");
    console.log("✅ KPIs fetched successfully:", response.data);
    return response.data.data;
  } catch (error) {
    console.error("❌ Failed to fetch KPIs:", error);
    throw error;
  }
};

export const apiGetTasksPerStatus = async () => {
  try {
    const response = await axios.get("/api/statistics/tasks-per-status");
    console.log("✅ Tasks per status fetched successfully:", response.data);
    return response.data.data;
  } catch (error) {
    console.error("❌ Failed to fetch tasks per status:", error);
    throw error;
  }
};

export const apiGetTasksPerMonth = async () => {
  try {
    const response = await axios.get("/api/statistics/tasks-per-month");
    console.log("✅ Tasks per month fetched successfully:", response.data);
    return response.data.data;
  } catch (error) {
    console.error("❌ Failed to fetch tasks per month:", error);
    throw error;
  }
};

export const apiGetUsers = async () => {
  try {
    const response = await axios.get("/api/users");
    console.log("✅ Users fetched successfully:", response.data);
    return response.data.data;
  } catch (error) {
    console.error("❌ Failed to fetch users:", error);
    throw error;
  }
};
  