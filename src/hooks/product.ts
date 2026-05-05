import { api } from "../lib/api";

export const product_get = async () => {
  const response = await api.get("/api/producto/");
  return response.data;
};

export const product_post = async (data: Record<string, unknown>) => {
  const response = await api.post("/api/producto/", data);
  return response.data;
};

export const product_put = async (payload: { id: number; data: Record<string, unknown> }) => {
  const response = await api.put(`/api/producto/${payload.id}`, payload.data);
  return response.data;
};

export const product_delete = async (id: number) => {
  const response = await api.delete(`/api/producto/${id}`);
  return response.data;
};
