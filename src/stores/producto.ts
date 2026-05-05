import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { product_get, product_post, product_put, product_delete } from "../hooks/product";

export function useProductStoreGet() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["products"],
    queryFn: product_get,
  });
  return { data, isLoading, isError };
}

export function useProductStorePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: product_post,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      alert("Producto creado exitosamente");
    },
    onError: () => {
      alert("Error al crear producto");
    },
  });
}

export function useProductStorePut() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: product_put,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      alert("Producto actualizado exitosamente");
    },
    onError: () => {
      alert("Error al actualizar producto");
    },
  });
}

export function useProductStoreDelete() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: product_delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      alert("Producto eliminado exitosamente");
    },
    onError: () => {
      alert("Error al eliminar producto");
    },
  });
}
