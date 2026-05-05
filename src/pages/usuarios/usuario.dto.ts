import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const UsuarioSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Ingresa un email válido"),
  password: z.string().min(4, "La contraseña debe tener al menos 4 caracteres"),
  rolId: z.coerce.number().min(1, "Debe seleccionar un rol"),
});

export const UsuarioResolver = zodResolver(UsuarioSchema);
