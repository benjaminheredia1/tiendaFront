import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Backend Vistas only has 'nombre', no 'ruta' field
export const VistaSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
});

export const VistaResolver = zodResolver(VistaSchema);
