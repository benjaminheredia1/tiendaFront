import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { tipos_get, tipos_post, tipos_put, tipos_delete } from "../hooks/tipo";

export function useTiposProductosStoreGet() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["tiposProductos"],
    queryFn: tipos_get,
  });
  return { data, isLoading, isError };
}

export function useTiposProductosStorePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: tipos_post,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tiposProductos"] });
      alert("Tipo de producto creado exitosamente");
    },
    onError: () => {
      alert("Error al crear tipo de producto");
    },
  });
}

export function useTiposProductosStorePut() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: tipos_put,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tiposProductos"] });
      alert("Tipo de producto actualizado exitosamente");
    },
    onError: () => {
      alert("Error al actualizar tipo de producto");
    },
  });
}

export function useTiposProductosStoreDelete() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: tipos_delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tiposProductos"] });
      alert("Tipo de producto eliminado exitosamente");
    },
    onError: () => {
      alert("Error al eliminar tipo de producto");
    },
  });
}
