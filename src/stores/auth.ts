import { useMutation } from "@tanstack/react-query";
import { login } from "../hooks/auth";

export function useAuthLogin() {
  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      if (data.access_token) {
        localStorage.setItem("token", data.access_token);
      }
    },
    onError: (error) => {
      console.error("Login failed:", error);
    },
  });
}
