
import { useQuery } from "@tanstack/react-query";
import { apiGetKPIs, apiGetTasksPerStatus, apiGetTasksPerMonth } from "@/lib/tasksApi";

export const useKPIs = () => {
  return useQuery({
    queryKey: ["kpis"],
    queryFn: apiGetKPIs,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useTasksPerStatus = () => {
  return useQuery({
    queryKey: ["tasks-per-status"],
    queryFn: apiGetTasksPerStatus,
    staleTime: 5 * 60 * 1000,
  });
};

export const useTasksPerMonth = () => {
  return useQuery({
    queryKey: ["tasks-per-month"],
    queryFn: apiGetTasksPerMonth,
    staleTime: 5 * 60 * 1000,
  });
};
