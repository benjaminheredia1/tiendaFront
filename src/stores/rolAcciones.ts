import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { rol_acciones_get, rol_acciones_post, rol_acciones_put, rol_acciones_delete } from "../hooks/rolAcciones";

export function useRolAccionesStoreGet() {
  return useQuery({
    queryKey: ["rolAcciones"],
    queryFn: rol_acciones_get,
  });
}

export function useRolAccionesStorePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: rol_acciones_post,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rolAcciones"] });
      alert("Rol acción creado exitosamente");
    },
    onError: () => {
      alert("Error al crear rol acción");
    },
  });
}

export function useRolAccionesStorePut() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: rol_acciones_put,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rolAcciones"] });
      alert("Rol acción actualizado exitosamente");
    },
    onError: () => {
      alert("Error al actualizar rol acción");
    },
  });
}

export function useRolAccionesStoreDelete() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: rol_acciones_delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rolAcciones"] });
      alert("Rol acción eliminado exitosamente");
    },
    onError: () => {
      alert("Error al eliminar rol acción");
    },
  });
}
