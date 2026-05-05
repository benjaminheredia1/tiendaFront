import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { roles_get, roles_post, roles_put, roles_delete } from "../hooks/roles";

export function useRolesStoreGet() {
  return useQuery({
    queryKey: ["roles"],
    queryFn: roles_get,
  });
}

export function useRolesStorePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: roles_post,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roles"] });
      alert("Rol creado exitosamente");
    },
    onError: () => {
      alert("Error al crear rol");
    },
  });
}

export function useRolesStorePut() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: roles_put,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roles"] });
      alert("Rol actualizado exitosamente");
    },
    onError: () => {
      alert("Error al actualizar rol");
    },
  });
}

export function useRolesStoreDelete() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: roles_delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roles"] });
      alert("Rol eliminado exitosamente");
    },
    onError: () => {
      alert("Error al eliminar rol");
    },
  });
}
