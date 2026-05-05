import { api } from "../lib/api";

export const rol_acciones_get = async () => {
  const response = await api.get("/api/rol-acciones");
  return response.data;
};

export const rol_acciones_post = async (data: Record<string, unknown>) => {
  const response = await api.post("/api/rol-acciones", data);
  return response.data;
};

export const rol_acciones_put = async (payload: { id: number; data: Record<string, unknown> }) => {
  const response = await api.put(`/api/rol-acciones/${payload.id}`, payload.data);
  return response.data;
};

export const rol_acciones_delete = async (id: number) => {
  const response = await api.delete(`/api/rol-acciones/${id}`);
  return response.data;
};
