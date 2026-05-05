import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { vistas_get, vistas_post, vistas_put, vistas_delete } from "../hooks/vistas";

export function useVistasStoreGet() {
  return useQuery({
    queryKey: ["vistas"],
    queryFn: vistas_get,
  });
}

export function useVistasStorePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: vistas_post,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vistas"] });
      alert("Vista creada exitosamente");
    },
    onError: () => {
      alert("Error al crear vista");
    },
  });
}

export function useVistasStorePut() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: vistas_put,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vistas"] });
      alert("Vista actualizada exitosamente");
    },
    onError: () => {
      alert("Error al actualizar vista");
    },
  });
}

export function useVistasStoreDelete() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: vistas_delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vistas"] });
      alert("Vista eliminada exitosamente");
    },
    onError: () => {
      alert("Error al eliminar vista");
    },
  });
}
