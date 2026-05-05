import { api } from "../lib/api";

export const tipos_get = async () => {
  try {
    const response = await api.get("/api/tipoProducto/");
    return response.data;
  } catch (error) {
    console.error("Error fetching tipos:", error);
    throw error;
  }
};

export const tipos_post = async (data: Record<string, unknown>) => {
  try {
    const response = await api.post("/api/tipoProducto/", data);
    return response.data;
  } catch (error) {
    console.error("Error posting tipo:", error);
    throw error;
  }
};

export const tipos_put = async (data: { id: number; data: Record<string, unknown> }) => {
  try {
    const response = await api.put(`/api/tipoProducto/${data.id}`, data.data);
    return response.data;
  } catch (error) {
    console.error("Error updating tipo:", error);
    throw error;
  }
};

export const tipos_delete = async (id: number) => {
  try {
    const response = await api.delete(`/api/tipoProducto/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting tipo:", error);
    throw error;
  }
};
