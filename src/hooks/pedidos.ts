import { api } from "../lib/api";

export const pedidos_get = async () => {
  const response = await api.get("/api/pedidos");
  return response.data;
};

export const pedidos_post = async (data: Record<string, unknown>) => {
  const response = await api.post("/api/pedidos", data);
  return response.data;
};

export const pedidos_put = async (payload: { id: number; data: Record<string, unknown> }) => {
  const response = await api.put(`/api/pedidos/${payload.id}`, payload.data);
  return response.data;
};

export const pedidos_delete = async (id: number) => {
  const response = await api.delete(`/api/pedidos/${id}`);
  return response.data;
};
