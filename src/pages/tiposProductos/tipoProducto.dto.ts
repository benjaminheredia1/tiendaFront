import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const TipoProductoSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  descripcion: z.string().optional(),
});

export const TipoProductoResolver = zodResolver(TipoProductoSchema);
