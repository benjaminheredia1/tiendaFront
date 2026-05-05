import { api } from "../lib/api";

export const roles_get = async () => {
  const response = await api.get("/api/roles");
  return response.data;
};

export const roles_post = async (data: Record<string, unknown>) => {
  const response = await api.post("/api/roles", data);
  return response.data;
};

export const roles_put = async (payload: { id: number; data: Record<string, unknown> }) => {
  const response = await api.put(`/api/roles/${payload.id}`, payload.data);
  return response.data;
};

export const roles_delete = async (id: number) => {
  const response = await api.delete(`/api/roles/${id}`);
  return response.data;
};
