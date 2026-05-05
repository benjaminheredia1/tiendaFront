import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const RolSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  descripcion: z.string().min(4, "La descripción debe tener al menos 4 caracteres"),
});

export const RolResolver = zodResolver(RolSchema);
