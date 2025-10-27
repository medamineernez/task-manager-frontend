
import { useQuery } from "@tanstack/react-query";
import { apiGetUsers } from "@/lib/tasksApi";

export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: apiGetUsers,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};
