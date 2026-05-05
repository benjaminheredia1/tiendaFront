import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { user_get, user_post, user_put, user_delete } from "../hooks/user";

export function useUserStoreGet() {
  return useQuery({
    queryKey: ["users"],
    queryFn: user_get,
  });
}

export function useUserStorePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: user_post,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      alert("Usuario creado exitosamente");
    },
    onError: () => {
      alert("Error al crear usuario");
    },
  });
}

export function useUserStorePut() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: user_put,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      alert("Usuario actualizado exitosamente");
    },
    onError: () => {
      alert("Error al actualizar usuario");
    },
  });
}

export function useUserStoreDelete() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: user_delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      alert("Usuario eliminado exitosamente");
    },
    onError: () => {
      alert("Error al eliminar usuario");
    },
  });
}
