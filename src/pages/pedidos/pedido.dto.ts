import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Backend expects: cantidad (number), precio (number), usuarioId (number), detalles (optional array)
export const PedidoSchema = z.object({
  usuarioId: z.coerce.number().min(1, "Debe seleccionar un usuario"),
  cantidad: z.coerce.number().min(1, "La cantidad debe ser al menos 1"),
  precio: z.coerce.number().min(0, "El precio debe ser un numero positivo"),
});

export const PedidoResolver = zodResolver(PedidoSchema);
