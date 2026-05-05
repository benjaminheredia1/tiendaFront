import { api } from "../lib/api";

export const login = async (credentials: Record<string, unknown>) => {
  const response = await api.post("/api/auth/login", credentials);
  return response.data;
};
