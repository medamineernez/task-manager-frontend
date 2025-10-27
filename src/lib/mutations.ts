import { useMutation } from "@tanstack/react-query";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:8000/';

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}
export interface LoginData {
  email: string;
  password: string;
}
export interface AuthResponse {
  status: boolean;
  message: string;
  data?: {
    user: {
      id: number;
      name: string;
      email: string;
      created_at: string;
      updated_at: string;
    };
    token: string;
    token_type: string;
  };
}
export type RegisterResponse = AuthResponse;
export type LoginResponse = AuthResponse;
export function useRegisterMutation() {
  return useMutation<RegisterResponse, Error, RegisterData>({
    mutationFn: async (data: RegisterData) => {
      console.log('Calling register endpoint:', `${API_BASE_URL}/api/auth/register`);
      const response = await fetch(
        `${API_BASE_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Register error response:', response.status, errorData);
        throw new Error(
          errorData.message || `HTTP error! status: ${response.status}`
        );
      }

      const result = await response.json();
      console.log('Register success:', result);
      return result;
    },
    onSuccess: (data) => {
      console.log("Registration successful:", data);
    },
    onError: (error) => {
      console.error("Registration failed:", error.message);
    },
  });
}
export function useLoginMutation() {
  return useMutation<LoginResponse, Error, LoginData>({
    mutationFn: async (data: LoginData) => {
      console.log('Calling login endpoint:', `${API_BASE_URL}/api/auth/login`);
      const response = await fetch(
        `${API_BASE_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Login error response:', response.status, errorData);
        throw new Error(
          errorData.message || `HTTP error! status: ${response.status}`
        );
      }

      const result = await response.json();
      console.log('Login success:', result);
      return result;
    },
    onSuccess: (data) => {
      console.log("Login successful:", data);
    },
    onError: (error) => {
      console.error("Login failed:", error.message);
    },
  });
}