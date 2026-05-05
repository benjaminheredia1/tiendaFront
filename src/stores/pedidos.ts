import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { pedidos_get, pedidos_post, pedidos_put, pedidos_delete } from "../hooks/pedidos";

export function usePedidosStoreGet() {
  return useQuery({
    queryKey: ["pedidos"],
    queryFn: pedidos_get,
  });
}

export function usePedidosStorePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: pedidos_post,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pedidos"] });
      alert("Pedido creado exitosamente");
    },
    onError: () => {
      alert("Error al crear pedido");
    },
  });
}

export function usePedidosStorePut() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: pedidos_put,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pedidos"] });
      alert("Pedido actualizado exitosamente");
    },
    onError: () => {
      alert("Error al actualizar pedido");
    },
  });
}

export function usePedidosStoreDelete() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: pedidos_delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pedidos"] });
      alert("Pedido eliminado exitosamente");
    },
    onError: () => {
      alert("Error al eliminar pedido");
    },
  });
}
