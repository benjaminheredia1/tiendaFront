import { api } from "../lib/api";

export const user_get = async () => {
  const response = await api.get("/api/user");
  return response.data;
};

export const user_post = async (data: Record<string, unknown>) => {
  const response = await api.post("/api/user", data);
  return response.data;
};

export const user_put = async (payload: { id: number; data: Record<string, unknown> }) => {
  const response = await api.put(`/api/user/${payload.id}`, payload.data);
  return response.data;
};

export const user_delete = async (id: number) => {
  const response = await api.delete(`/api/user/${id}`);
  return response.data;
};
