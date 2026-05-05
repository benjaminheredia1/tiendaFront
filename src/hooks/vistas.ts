import { api } from "../lib/api";

export const vistas_get = async () => {
  const response = await api.get("/api/vistas");
  return response.data;
};

export const vistas_post = async (data: Record<string, unknown>) => {
  const response = await api.post("/api/vistas", data);
  return response.data;
};

export const vistas_put = async (payload: { id: number; data: Record<string, unknown> }) => {
  const response = await api.put(`/api/vistas/${payload.id}`, payload.data);
  return response.data;
};

export const vistas_delete = async (id: number) => {
  const response = await api.delete(`/api/vistas/${id}`);
  return response.data;
};
